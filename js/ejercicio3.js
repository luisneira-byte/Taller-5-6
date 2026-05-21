var lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.";
var lorem2 = "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.";

document.write("<div style='border-bottom:1px solid #ccc; padding:8px;'>");
document.write("<a href='#' style='color:blue; margin-right:15px;'>Opción 1</a>");
document.write("<a href='#' style='color:blue; margin-right:15px;'>Opción 2</a>");
document.write("<a href='#' style='color:blue; margin-right:15px;'>Opción 3</a>");
document.write("<a href='#' style='color:blue; margin-right:15px;'>Opción 4</a>");
document.write("<a href='#' style='color:blue; margin-right:15px;'>Opción 5</a>");
document.write("</div>");


document.write("<table width='100%' cellpadding='10' cellspacing='0'>");
document.write("<tr>");

document.write("<td width='40%' valign='top' style='border:1px solid #aaa;'>");
document.write("<p><em>Group Name</em></p>");
document.write("<img src='../recursos/imagen/naruto.jpg' width='100%' alt='Imagen 1'>");
document.write("<p>" + lorem + "</p>");
document.write("<p>" + lorem2 + "</p>");
document.write("<p>" + lorem + "</p>");
document.write("</td>");

document.write("<td width='60%' valign='top'>");
document.write("<table width='100%' cellpadding='5' cellspacing='0'>");
document.write("<tr>");

document.write("<td width='60%' valign='top'>");
document.write("<img src='../recursos/imagen/itachi.webp' width='100%' alt='Imagen 2'>");
document.write("<p>" + lorem2 + "</p>");
document.write("</td>");

document.write("<td width='40%' valign='top'>");
document.write("<img src='../recursos/imagen/7o.jpg' width='100%' alt='Imagen 3'><br><br>");
document.write("<img src='../recursos/imagen/itachi.webp' width='100%' alt='Imagen 4'><br><br>");
document.write("<img src='../recursos/imagen/naruto.jpg' width='100%' alt='Imagen 5'>");
document.write("</td>");

document.write("</tr>");
document.write("</table>");
document.write("</td>");

document.write("</tr>");
document.write("</table>");