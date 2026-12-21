function checkInput(event) {

      event.preventDefault(); 

      const userInput = document.getElementById("secretCode").value;

      if (userInput === "lia") {
        window.location.href = "secondmain.html"; 
      }

      else {
        document.getElementById("errorMessage").textContent = "how can you not know? :(";
      }

      setTimeout(() => {
        window.location.reload();
      }, 2000);

    }