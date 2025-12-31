// 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏切换页面
    const navLinks = document.querySelectorAll('.nav a');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // 隐藏所有板块
            sections.forEach(section => {
                section.style.display = 'none';
            });
            // 显示对应板块
            const targetId = this.getAttribute('href');
            // 根据目标部分设置正确的 display 值
            if(targetId === '#home'){
                document.querySelector(targetId).style.display = 'flex';
            } else if(targetId === '#hobby' || targetId === '#message') {
                document.querySelector(targetId).style.display = 'flex';
            } else {
                document.querySelector(targetId).style.display = 'block';
            }
        });
    });
    // 默认显示首页
    document.querySelector('#home').style.display = 'flex';
});
