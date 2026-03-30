//To store data in Browser
let tracker = JSON.parse(localStorage.getItem("tracker")) || [];

const list = document.querySelector("#list ul");
document.getElementById("login").addEventListener("submit", function (e) {
  e.preventDefault();

  let des = document.getElementById("id1").value;
  let amt = parseFloat(document.getElementById("id2").value);
  if (!des || isNaN(amt)) {
    alert("Please enter valid data");
  }
  tracker.push({
    id: Date.now(),
    des: des,
    amt: amt,
  })
  //To Save data in Browser
  localStorage.setItem("tracker", JSON.stringify(tracker));
  document.getElementById("id1").value = "";
  document.getElementById("id2").value = "";
  interactive();
  visual();
});
function interactive() {
  list.innerHTML = "";
  let total = 0;
  tracker.forEach(t => {
    total += t.amt;
    const li = document.createElement("li");
    if (t.amt > 0) {
      li.style.color = "rgb(25, 99, 21)";
    }
    else {
      li.style.color = "red";
    }

    li.innerHTML = `<span class="desc">${t.des}</span> 
        <span class="amount">${t.amt}</span>
         <span class="delete" onclick="deleteButton('${t.id}')">❌</span>`;

    list.appendChild(li);

  })
}

// To delete a specific list
function deleteButton(id) {
  tracker = tracker.filter(t => t.id != id);
  localStorage.setItem("tracker", JSON.stringify(tracker));
  console.log(id);
    interactive();
  visual();

}
window.deleteButton=deleteButton;
let chart;
function visual() {
  let income = 0;
  let spent = 0;
  tracker.forEach(t => {
    if (t.amt > 0) {
      income += t.amt;
    }
    else {
      spent += t.amt;
    }
  });
  const diagram = document.getElementById("chart").getContext("2d");
  if (chart) {
    chart.destroy();
  }
  chart = new Chart(diagram, {
    type: "doughnut",
    data: {
      labels: ["Income", "Spent"],
      datasets: [{
        data: [income, Math.abs(spent)],
        backgroundColor: ["rgb(60, 147, 228)", "rgb(255, 108, 107)"],
      }]
    }
  });
}
interactive();
visual();
function reset() {
  localStorage.clear();
  location.reload();
}
