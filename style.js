document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  document.getElementById("response").innerText = 
    "Thank you for your query, " + document.getElementById("name").value + "! I'll get back to you soon.";
  
  this.reset();
});