// ═══════════════════════════════════════════════════════════
// 天道语录 - 主应用逻辑
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
    // 初始化
    initTheme();
    initCategoryCounts();
    renderQuotes(quotesData);
    renderCharacters(charactersData);
    renderScenes(scenesData);
    setupEventListeners();
    updateTotalCount();
});

// ═══════════════ 主题切换 ═══════════════
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const sunIcon = document.querySelector('.icon-sun');
    const moonIcon = document.querySelector('.icon-moon');
    if (theme === 'dark') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
}

// ═══════════════ 初始化计数 ═══════════════
function initCategoryCounts() {
    const counts = {
        all: quotesData.length,
        culture: 0,
        business: 0,
        philosophy: 0,
        love: 0,
        life: 0
    };

    quotesData.forEach(quote => {
        if (counts.hasOwnProperty(quote.category)) {
            counts[quote.category]++;
        }
    });

    Object.keys(counts).forEach(category => {
        const countElement = document.getElementById(`count-${category}`);
        if (countElement) {
            countElement.textContent = counts[category];
        }
    });
}

function updateTotalCount() {
    const totalElement = document.getElementById('totalQuotes');
    if (totalElement) {
        totalElement.textContent = quotesData.length;
    }
}

// ═══════════════ 渲染语录 ═══════════════
function renderQuotes(quotes) {
    const grid = document.getElementById('quotesGrid');
    const noResults = document.getElementById('noResults');

    if (quotes.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    grid.innerHTML = quotes.map((quote, index) => `
        <div class="quote-card" data-id="${quote.id}" style="animation-delay: ${index * 0.05}s">
            <div class="quote-header">
                <span class="quote-category">${quote.categoryLabel}</span>
                <span class="quote-number">#${quote.id}</span>
            </div>
            <p class="quote-text">${quote.text}</p>
            <div class="quote-footer">
                <div class="quote-source">—— 丁元英 · ${quote.source}</div>
                ${quote.scene ? `<div class="quote-scene">${quote.scene}</div>` : ''}
            </div>
        </div>
    `).join('');
}

// ═══════════════ 渲染人物 ═══════════════
function renderCharacters(characters) {
    const grid = document.getElementById('charactersGrid');

    grid.innerHTML = characters.map((char, index) => `
        <div class="character-card" style="animation-delay: ${index * 0.1}s">
            <div class="character-avatar">${char.name.charAt(0)}</div>
            <h3 class="character-name">${char.name}</h3>
            <div class="character-role">${char.role}</div>
            <p class="character-desc">${char.description}</p>
            <div class="character-quotes">
                「${char.quotes[0]}」
            </div>
        </div>
    `).join('');
}

// ═══════════════ 渲染场景 ═══════════════
function renderScenes(scenes) {
    const timeline = document.getElementById('scenesTimeline');

    timeline.innerHTML = scenes.map((scene, index) => `
        <div class="scene-item" style="animation-delay: ${index * 0.15}s">
            <span class="scene-episode">${scene.episode}</span>
            <h3 class="scene-title">${scene.title}</h3>
            <p class="scene-desc">${scene.description}</p>
            <div class="scene-quotes">
                ${scene.quotes.map(q => `「${q}」`).join('<br>')}
            </div>
        </div>
    `).join('');
}

// ═══════════════ 筛选与搜索 ═══════════════
function filterByCategory(category) {
    let filtered;
    if (category === 'all') {
        filtered = quotesData;
    } else {
        filtered = quotesData.filter(quote => quote.category === category);
    }
    renderQuotes(filtered);
}

function searchQuotes(query) {
    if (!query.trim()) {
        renderQuotes(quotesData);
        return;
    }

    const filtered = quotesData.filter(quote =>
        quote.text.includes(query) ||
        quote.categoryLabel.includes(query) ||
        quote.source.includes(query) ||
        (quote.scene && quote.scene.includes(query))
    );

    renderQuotes(filtered);
}

// ═══════════════ 弹窗功能 ═══════════════
function openModal(quoteId) {
    const quote = quotesData.find(q => q.id === quoteId);
    if (!quote) return;

    document.getElementById('modalCategory').textContent = quote.categoryLabel;
    document.getElementById('modalText').textContent = quote.text;
    document.getElementById('modalSource').textContent = `—— 丁元英 · ${quote.source}`;
    document.getElementById('modalScene').textContent = quote.scene || '';

    const modal = document.getElementById('quoteModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('quoteModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ═══════════════ 事件监听 ═══════════════
function setupEventListeners() {
    // 主题切换
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // 分类按钮点击
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterByCategory(this.dataset.category);
        });
    });

    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');

    searchInput.addEventListener('input', function() {
        searchQuotes(this.value);
    });

    searchBtn.addEventListener('click', function() {
        searchQuotes(searchInput.value);
    });

    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchQuotes(this.value);
        }
    });

    // 语录卡片点击 - 直接复制
    document.getElementById('quotesGrid').addEventListener('click', function(e) {
        const card = e.target.closest('.quote-card');
        if (card) {
            const id = parseInt(card.dataset.id);
            const quote = quotesData.find(q => q.id === id);
            if (quote) {
                copyToClipboard(quote.text);
                showToast('已复制语录');
            }
        }
    });

    // 弹窗关闭
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('quoteModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // 弹窗复制
    document.getElementById('modalCopy').addEventListener('click', function() {
        const text = document.getElementById('modalText').textContent;
        copyToClipboard(text);
        showToast('已复制语录');
    });

    // ESC 关闭弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // 导航链接平滑滚动
    document.querySelectorAll('.nav-link, .hero-btn, .footer-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // 回到顶部按钮
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 头部导航高亮
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ═══════════════ 工具函数 ═══════════════
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
    } catch (err) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}
