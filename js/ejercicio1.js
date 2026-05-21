document.write("<h2 style='text-align:center;'>Horario del Evento (3 Dias)</h2>");

document.write("<table border='1' cellpadding='10' cellspacing='0' width='100%'>");

// ENCABEZADOS
document.write("<tr>");
document.write("<th>Día</th>");
document.write("<th>8:00 - 9:00</th>");
document.write("<th>9:00 - 10:00</th>");
document.write("<th>10:00 - 11:00</th>");
document.write("<th>11:00 - 12:00</th>");
document.write("<th>12:00 - 13:00</th>");
document.write("<th>13:00 - 14:00</th>");
document.write("<th>14:00 - 15:00</th>");
document.write("</tr>");

// LUNES fila 1
document.write("<tr>");
document.write("<td rowspan='2' align='center'><b>Lunes</b></td>");
document.write("<td>Sesión de Apertura</td>");
document.write("<td></td>");
document.write("<td>Descanso</td>");
document.write("<td>Charla Técnica A</td>");
document.write("<td></td>");
document.write("<td rowspan='2'>Almuerzo</td>");
document.write("<td>Taller Práctico</td>");
document.write("</tr>");

// LUNES fila 2
document.write("<tr>");
document.write("<td>Panel de Discusión</td>");
document.write("<td></td>");
document.write("<td>Networking</td>");
document.write("<td>Charla Técnica B</td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("</tr>");

// MARTES fila 1
document.write("<tr>");
document.write("<td rowspan='3' align='center'><b>Martes</b></td>");
document.write("<td>Registro</td>");
document.write("<td>Keynote</td>");
document.write("<td></td>");
document.write("<td>Descanso</td>");
document.write("<td>Charla Técnica C</td>");
document.write("<td></td>");
document.write("<td>Mesa Redonda</td>");
document.write("</tr>");

// MARTES fila 2
document.write("<tr>");
document.write("<td>Taller Avanzado</td>");
document.write("<td></td>");
document.write("<td rowspan='2'>Networking</td>");
document.write("<td>Charla Técnica D</td>");
document.write("<td></td>");
document.write("<td rowspan='2'>Exhibición</td>");
document.write("<td></td>");
document.write("</tr>");

// MARTES fila 3
document.write("<tr>");
document.write("<td>Charla Técnica E</td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("</tr>");

// MIÉRCOLES fila 1
document.write("<tr>");
document.write("<td rowspan='3' align='center'><b>Miércoles</b></td>");
document.write("<td rowspan='3'>Desayuno de Negocios</td>");
document.write("<td></td>");
document.write("<td>Descanso</td>");
document.write("<td>Charla Técnica F</td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("<td>Conferencia de Cierre</td>");
document.write("</tr>");

// MIÉRCOLES fila 2
document.write("<tr>");
document.write("<td></td>");
document.write("<td>Panel de Discusión</td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("<td rowspan='2'>Almuerzo</td>");
document.write("<td>Networking</td>");
document.write("</tr>");

// MIÉRCOLES fila 3
document.write("<tr>");
document.write("<td></td>");
document.write("<td>Entrega de Premios</td>");
document.write("<td><s>Taller Final</s></td>");
document.write("<td></td>");
document.write("<td></td>");
document.write("</tr>");

document.write("</table>");