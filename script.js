// 可以在这里修改你想对她说的话
const messages = `生日快乐。

让 AI 写了几版告白，
怎么看怎么肉麻——
像美式全糖热巧克力，齁甜齁甜的。
所以这版，我自己来写。

你总问我多爱你。
我答不上来，不是因为说不清，
是因为我觉得，
最浪漫的事不是说一百遍"我爱你"，
而是执子之手，与子偕老。

我的心意，不言自明。

新的一年，请多指教。`;

const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicStatus = document.getElementById('musicStatus');

bgMusic.volume = 0.6;

document.getElementById('clickMe').addEventListener('click', function() {
    // 隐藏按钮
    this.classList.add('hidden');
    
    // 显示内容
    const content = document.getElementById('content');
    content.classList.remove('hidden');
    musicToggle.classList.remove('hidden');
    startMusic();
    
    // 延迟一小段时间后开始打字机效果
    setTimeout(() => {
        typeWriter();
    }, 1000);
    
    // 开始下落爱心特效
    setInterval(createHeart, 300);
});

musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        startMusic();
        return;
    }

    bgMusic.pause();
});

bgMusic.addEventListener('play', () => {
    musicToggle.classList.add('playing');
    musicStatus.textContent = 'BGM 正在播放：余佳运 - 和你';
});

bgMusic.addEventListener('pause', () => {
    musicToggle.classList.remove('playing');
    musicStatus.textContent = '点击继续播放：余佳运 - 和你';
});

function startMusic() {
    bgMusic.play().catch(() => {
        musicToggle.classList.remove('playing');
        musicStatus.textContent = '点这里播放：余佳运 - 和你';
    });
}

let i = 0;
function typeWriter() {
    if (i < messages.length) {
        document.getElementById('typewriter').innerHTML += messages.charAt(i);
        i++;
        // 打字速度，单位毫秒
        let speed = messages.charAt(i-1) === '\n' ? 500 : 100;
        setTimeout(typeWriter, speed);
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    // 可以替换为不同颜色的爱心或emoji
    const hearts = ['❤️', '💖', '💕', '💗', '💓'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4到7秒之间
    heart.style.fontSize = Math.random() * 15 + 15 + 'px'; // 15px到30px之间
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// 生成动态星空背景
function createStars(type, count) {
    let result = '';
    for(let i = 0; i < count; i++) {
        let x = Math.floor(Math.random() * 2000);
        let y = Math.floor(Math.random() * 2000);
        result += `${x}px ${y}px #FFF, `;
    }
    // 移除最后的逗号和空格
    result = result.slice(0, -2);
    
    const style = document.createElement('style');
    let size = type === 'stars' ? '1px' : type === 'stars2' ? '2px' : '3px';
    let duration = type === 'stars' ? '50s' : type === 'stars2' ? '100s' : '150s';
    
    style.innerHTML = `
        #${type} {
            width: ${size};
            height: ${size};
            background: transparent;
            box-shadow: ${result};
            animation: animStar ${duration} linear infinite;
        }
        #${type}:after {
            content: " ";
            position: absolute;
            top: 2000px;
            width: ${size};
            height: ${size};
            background: transparent;
            box-shadow: ${result};
        }
        @keyframes animStar {
            from { transform: translateY(0px); }
            to { transform: translateY(-2000px); }
        }
    `;
    document.head.appendChild(style);
}

// 初始化星空（参数分别为：元素ID和星星数量）
createStars('stars', 700);
createStars('stars2', 200);
createStars('stars3', 100);
