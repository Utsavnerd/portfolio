

    // function renderProjects() {
    //   var container = document.getElementById("project-list");
    //   var html = "";

    //   for (var i = 0; i < projects.length; i++) {
    //     var p = projects[i];
    //     html += '<div class="project-card">';
    //     html += '<h3>' + p.title + '</h3>';
    //     html += '<p>' + p.desc + '</p>';
    //     html += '<a href="' + p.link + '">View Project &rarr;</a>';
    //     html += '</div>';
    //   }

    //   container.innerHTML = html;
    // }

    function sendMessage() {
      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var message = document.getElementById("message").value.trim();

      if (name === "" || email === "" || message === "") {
        alert("Please fill in all the fields.");
        return;
      }

      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";

      var msg = document.getElementById("form-msg");
      msg.style.display = "block";

      setTimeout(function() {
        msg.style.display = "none";
      }, 4000);
    }

    var links = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function(e) {
        var target = document.querySelector(this.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    }

    renderProjects();