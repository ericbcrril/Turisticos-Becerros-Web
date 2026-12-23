const sendMessage = (event) => {
  event.preventDefault();
  const f = event.target;
  const [phone, bus] = f.busContact.value.split('-');
  const lines = [
    `Hola, soy ${f.userName.value}, quiero cotizar la unidad ${bus}.`,
    f.destination.value && `Destino: ${f.destination.value}`,
    f.date.value && `Fecha: ${f.date.value}`,
    f.passengers.value && `Pasajeros: ${f.passengers.value}`,
    f.message.value,
  ].filter(Boolean);
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
};
export default sendMessage;
