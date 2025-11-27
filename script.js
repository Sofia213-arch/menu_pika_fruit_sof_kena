function pedir() {
  const mensaje = encodeURIComponent("¡Hola! Quiero pedir una charolita de PikaFruit 🍓");
  const telefono = "9971293675";
  // si hay conexión abre WhatsApp, si no, avisa
  if (navigator.onLine) {
    window.open(`https://wa.me/52${telefono}?text=${mensaje}`, "_blank");
  } else {
    alert("😅 Parece que no tienes conexión a Internet.\nPero puedes ver el menú completo offline ❤️");
  }
}
