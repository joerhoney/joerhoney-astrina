// M-D-YYYY. Uses UTC so a date stored as midnight UTC doesn't slip a day.
const dateFormat = (datestring) => {
  if (!datestring) return "";
  const date = new Date(datestring);
  return `${date.getUTCMonth() + 1}-${date.getUTCDate()}-${date.getUTCFullYear()}`;
};

export default dateFormat;
