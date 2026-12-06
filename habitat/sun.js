/*
  HABITAT · posición del sol (sin librerías).

  Algoritmo de la NOAA (Solar Calculator, basado en Jean Meeus,
  "Astronomical Algorithms"). Precisión publicada por la NOAA: del orden de
  1 minuto en salida y puesta y una fracción de grado en la posición para
  fechas entre 1800 y 2100. Validado en sun-test.html frente a timeanddate.com.

  Uso:
    Sun.at(loc, "2026-06-21", 14.25)   → { azimuth, elevation }   (grados)
    Sun.day(loc, "2026-06-21")         → { sunrise, sunset, noon, noonElevation, riseAzimuth, setAzimuth }
  loc = { lat, lon, tz }  (lon positiva al ESTE; tz IANA, p. ej. "Europe/Madrid")
  Las horas son decimales en HORA LOCAL de la zona tz (con cambio de hora).
*/
window.Sun = (() => {
  "use strict";
  const RAD = Math.PI / 180;
  const DEG = 180 / Math.PI;
  const mod = (a, n) => ((a % n) + n) % n;

  /* --- Zona horaria: diferencia local − UTC en minutos, con horario de verano --- */
  const fmtCache = {};
  function tzOffsetMin(utcMs, tz) {
    const f = fmtCache[tz] || (fmtCache[tz] = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }));
    const p = {};
    for (const { type, value } of f.formatToParts(new Date(utcMs))) p[type] = value;
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
    return Math.round((asUtc - utcMs) / 60000);
  }

  // Fecha "AAAA-MM-DD" + hora local decimal → instante UTC (ms)
  function localToUtc(dateStr, hours, tz) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const wall = Date.UTC(y, m - 1, d) + hours * 3600000; // la hora de pared, leída como si fuera UTC
    let off = tzOffsetMin(wall, tz);
    off = tzOffsetMin(wall - off * 60000, tz);              // segunda pasada: acierta junto al cambio de hora
    return wall - off * 60000;
  }

  /* --- Núcleo NOAA --- */
  function solar(utcMs) {
    const jd = utcMs / 86400000 + 2440587.5;
    const T = (jd - 2451545) / 36525;                        // siglos julianos desde J2000

    const L0 = mod(280.46646 + T * (36000.76983 + T * 0.0003032), 360);
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T))
            + Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T)
            + Math.sin(3 * M * RAD) * 0.000289;
    const omega = 125.04 - 1934.136 * T;
    const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega * RAD); // longitud aparente
    const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
    const eps = eps0 + 0.00256 * Math.cos(omega * RAD);               // oblicuidad corregida

    const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD)); // radianes
    const y = Math.tan((eps / 2) * RAD) ** 2;
    const eot = 4 * DEG * (                                            // ecuación del tiempo (min)
      y * Math.sin(2 * L0 * RAD)
      - 2 * e * Math.sin(M * RAD)
      + 4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD)
      - 0.5 * y * y * Math.sin(4 * L0 * RAD)
      - 1.25 * e * e * Math.sin(2 * M * RAD));
    return { decl, eot };
  }

  // Refracción atmosférica (fórmula de la NOAA), en grados
  function refraction(el) {
    if (el > 85) return 0;
    const t = Math.tan(el * RAD);
    let r;
    if (el > 5) r = 58.1 / t - 0.07 / t ** 3 + 0.000086 / t ** 5;
    else if (el > -0.575) r = 1735 + el * (-518.2 + el * (103.4 + el * (-12.79 + el * 0.711)));
    else r = -20.772 / t;
    return r / 3600;
  }

  // Posición para un instante UTC. apparent = con refracción (lo que se ve)
  function positionUtc(utcMs, lat, lon, apparent = true) {
    const { decl, eot } = solar(utcMs);
    const utcMin = mod(utcMs / 60000, 1440);
    const tst = mod(utcMin + eot + 4 * lon, 1440);                     // tiempo solar verdadero (min)
    const ha = (tst / 4 - 180) * RAD;                                   // ángulo horario
    const phi = lat * RAD;
    const cosZ = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(ha);
    let el = 90 - Math.acos(Math.max(-1, Math.min(1, cosZ))) * DEG;
    // Acimut desde el norte, en sentido horario
    const az = mod(Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(decl) * Math.cos(phi)) * DEG + 180, 360);
    if (apparent) el += refraction(el);
    return { azimuth: az, elevation: el };
  }

  function at(loc, dateStr, hours) {
    return positionUtc(localToUtc(dateStr, hours, loc.tz), loc.lat, loc.lon);
  }

  /* --- Salida, puesta y mediodía (búsqueda numérica sobre el día local) --- */
  // Criterio estándar: centro del sol a −0,833° geométricos (refracción + radio del disco)
  const H0 = -0.833;
  function day(loc, dateStr) {
    const geo = (h) => positionUtc(localToUtc(dateStr, h, loc.tz), loc.lat, loc.lon, false).elevation;
    const cross = (a, b) => {             // bisección entre a y b (horas) donde geo − H0 cambia de signo
      let fa = geo(a) - H0;
      for (let i = 0; i < 30; i++) {
        const m = (a + b) / 2, fm = geo(m) - H0;
        if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m;
      }
      return (a + b) / 2;
    };
    let sunrise = null, sunset = null, noon = 12, best = -90;
    const step = 1 / 6;                   // muestreo cada 10 minutos
    let prev = geo(0);
    for (let h = step; h <= 24 + 1e-9; h += step) {
      const cur = geo(h);
      if (prev < H0 && cur >= H0 && sunrise === null) sunrise = cross(h - step, h);
      if (prev >= H0 && cur < H0) sunset = cross(h - step, h);
      if (cur > best) { best = cur; noon = h; }
      prev = cur;
    }
    // Afinar el mediodía (máximo) con búsqueda ternaria
    let a = noon - step, b = noon + step;
    for (let i = 0; i < 40; i++) {
      const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3;
      if (geo(m1) < geo(m2)) a = m1; else b = m2;
    }
    noon = (a + b) / 2;
    return {
      sunrise, sunset, noon,
      noonElevation: at(loc, dateStr, noon).elevation,
      riseAzimuth: sunrise === null ? null : at(loc, dateStr, sunrise).azimuth,
      setAzimuth: sunset === null ? null : at(loc, dateStr, sunset).azimuth,
    };
  }

  return { at, day, positionUtc, localToUtc, tzOffsetMin };
})();
