document.addEventListener('DOMContentLoaded', () => {

    const img = document.getElementById('imgPath');
    const list = document.getElementById('noticeList');
    const pictureBlock = document.querySelector('.picture');
    const select = document.createElement('select');
    select.className = 'drpDwn menus';

    const options = [
        { label: 'Yellow', file: 'Rose-yellow.jpg' },
        { label: 'Red', file: 'Rose-red.jpg' },
        { label: 'Pink', file: 'Rose-pink.jpg' },
    ];

    const base = 'assets/';

    options.forEach(o => {
        const opt = document.createElement('option');
        opt.value = o.file;
        opt.textContent = o.label;
        if (img.src.endsWith(o.file)) opt.selected = true;
        select.appendChild(opt);
    });
    pictureBlock.prepend(select);

    select.addEventListener('change', () => {
        img.src = base + select.value;
        img.alt = `${select.options[select.selectedIndex].label} rose`;
    });

    img.style.transition = 'transform 300ms ease';
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.4)';
    });


    img.addEventListener('click', () => {
        const li = document.createElement('li');
        const color = select.options[select.selectedIndex].label;
        li.textContent = `Clicked ${color} rose`;
        list.appendChild(li);
    });

    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
        list.innerHTML = '';
    });
});
