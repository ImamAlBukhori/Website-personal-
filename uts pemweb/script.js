function tampilkanFakta() {
  const faktaList = [
    "Saya suka belajar sambil mendengarkan musik 🎵",
    "Saya bercita-cita menjadi Web Developer handal 💻",
    "Saya percaya desain yang bagus dimulai dari kode yang rapi ✨",
    "Kopi + Koding = Kombinasi terbaik ☕💡"
  ];

  const fakta = faktaList[Math.floor(Math.random() * faktaList.length)];
  document.getElementById("fakta").textContent = fakta;
}
