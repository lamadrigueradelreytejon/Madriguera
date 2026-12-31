/* ============================================================
   DATOS DE LA ASOCIACIÓN: esto es lo único que hay que editar
   ============================================================ */
const DATOS = {
  whatsapp: 'https://chat.whatsapp.com/BCMfa7heEGKBZoV8Cw4FPs',    // enlace de invitación: https://chat.whatsapp.com/...
  instagram: 'https://www.instagram.com/lamadrigueradelreytejon/',   // https://www.instagram.com/vuestro_usuario
  invitados: 'https://script.google.com/macros/s/AKfycbzbZc4DIAsDfCwmNNhZmOwDszXPsSK7SeY5gEhETT6_HQpGxzXczjsROassjK2nkfIszA/exec',   // registro de invitados: https://script.google.com/macros/s/.../exec
  // ID del calendario PÚBLICO (Google Calendar > Configuración > Integrar el calendario)
  calendario: 'lamadrigueradelreytejon@gmail.com',  // algo como: abc123@group.calendar.google.com
  direccion: '',   // calle, número y ciudad
  horario: '',     // por ejemplo: Sábados de 17:00 a 21:00
  correo: 'lamadrigueradelreytejon@gmail.com'
};
// Fotos: { src: 'fotos/torneo.jpg', texto: 'Torneo de primavera' }
const FOTOS = [];
const CLUBES = [
  { icono: 'libro',    nombre: 'Club de lectura', texto: 'Elegimos un libro entre todos, cada uno lo lee a su ritmo y luego nos juntamos para comentarlo. Da igual si te ha encantado o si lo has dejado a medias: las mejores charlas salen cuando no estamos de acuerdo.' },
  { icono: 'cartas',   nombre: 'Club de Magic: The Gathering', texto: 'Jugamos Commander completamente casual, con mazos entre bracket 2 y 3. Aquí se viene a echar partidas largas, probar cartas curiosas y reírse en la mesa, no a ganar en el tercer turno.' },
  { icono: 'claqueta', nombre: 'Club de cine', texto: 'Vemos una película y nos quedamos a hablar de ella. Caben los clásicos, los estrenos, las rarezas y las que son tan malas que acaban siendo buenas. Trae tu propuesta para la próxima.' },
  { icono: 'comic',    nombre: 'Club del cómic', texto: 'Superhéroes, manga, cómic europeo, novela gráfica o tebeos de toda la vida. Compartimos lecturas, nos recomendamos series y comentamos tanto el guion como el dibujo.' }
];
// [nombre, tipo, mín. jugadores, máx. jugadores, minutos]
const JUEGOS = [
  ['¡Aventureros al Tren! Europa','Familiar',2,5,60],['7 Wonders','Cartas',3,7,30],['Azul','Abstracto',2,4,45],['Carcassonne','Familiar',2,5,45],
  ['Catan','Estrategia',3,4,90],['Código Secreto','Grupos',2,8,15],['Dixit','Grupos',3,6,30],['Gloomhaven','Cooperativo',1,4,120],
  ['Pandemic','Cooperativo',2,4,45],['Root','Estrategia',2,4,90],['Terraforming Mars','Estrategia',1,5,120],['Virus!','Cartas',2,6,20],['Wingspan','Estrategia',1,5,70]
];
// Citas de ejemplo que se repiten cada semana (0 domingo ... 6 sábado). Solo se ven sin calendario de Google.
const SEMANA = [
  { dia: 6, ini: '17:00', fin: '21:00', titulo: 'Tarde de juegos abierta' }
];
