function insert_Row() {
  const table = document.getElementById("sampleTable");

  const rowIndex = table.rows.length + 1;

  const newRow = table.insertRow();

  const cell1 = newRow.insertCell(0);

  const cell2 = newRow.insertCell(1);

  cell1.textContent = `Row${rowIndex} cell1`;
  
  cell2.textContent = `Row${rowIndex} cell2`;
}
