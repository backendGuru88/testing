
    document.addEventListener('DOMContentLoaded', function() {
      const menuToggle = document.getElementById('menu-bar');
      const submenuLinks = document.querySelectorAll('.has-submenu > a');

      // Handle all submenu clicks (including nested ones)
      submenuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          if (window.innerWidth <= 991) {
            e.preventDefault();
            
            const parentLi = this.parentElement;
            const submenu = parentLi.querySelector('ul');
            const toggle = this.querySelector('.toggle');
            
            if (submenu) {
              if (parentLi.classList.contains('open')) {
                parentLi.classList.remove('open');
                submenu.style.display = 'none';
                toggle.textContent = '+';
                
                // Close any nested submenus
                const nestedOpenItems = submenu.querySelectorAll('.has-submenu.open');
                nestedOpenItems.forEach(nestedItem => {
                  nestedItem.classList.remove('open');
                  const nestedSubmenu = nestedItem.querySelector('ul');
                  if (nestedSubmenu) nestedSubmenu.style.display = 'none';
                  const nestedToggle = nestedItem.querySelector('.toggle');
                  if (nestedToggle) nestedToggle.textContent = '+';
                });
              } else {
                // Close sibling submenus at the same level
                const siblings = parentLi.parentElement.querySelectorAll('.has-submenu.open');
                siblings.forEach(sibling => {
                  if (sibling !== parentLi) {
                    sibling.classList.remove('open');
                    const siblingSubmenu = sibling.querySelector('ul');
                    if (siblingSubmenu) siblingSubmenu.style.display = 'none';
                    const siblingToggle = sibling.querySelector('.toggle');
                    if (siblingToggle) siblingToggle.textContent = '+';
                  }
                });
                
                parentLi.classList.add('open');
                submenu.style.display = 'block';
                toggle.textContent = '-';
              }
            }
          }
        });
      });
    });


   // 🔍 Search toggle
  const searchIcon = document.getElementById("search-icon");
  const searchBox = document.getElementById("search-box");

  searchIcon.addEventListener("click", (e) => {
    e.preventDefault();
    if (searchBox.style.display === "none" || searchBox.style.display === "") {
      searchBox.style.display = "inline-block";
      searchBox.focus();
    } else {
      searchBox.style.display = "none";
    }
  });