document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) toggle.addEventListener('click', () => sidebar.classList.toggle('open'));

  const departmentSelect = document.getElementById('departmentSelect');
  const optionSelect = document.getElementById('optionSelect');
  if (departmentSelect && optionSelect) {
    const filterOptions = () => {
      const department = departmentSelect.value;
      [...optionSelect.options].forEach(option => {
        if (!option.value) return;
        option.hidden = Boolean(department && option.dataset.department !== department);
        option.disabled = option.hidden;
      });
      const selected = optionSelect.options[optionSelect.selectedIndex];
      if (selected && selected.hidden) optionSelect.value = '';
    };
    departmentSelect.addEventListener('change', filterOptions);
    filterOptions();
  }
});
