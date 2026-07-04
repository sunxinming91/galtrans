// ===== GalTrans 通用脚本 =====

// --- 移动端导航 ---
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function() {
      links.classList.toggle('open');
    });

    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav')) {
        links.classList.remove('open');
      }
    });
  }

  // --- FAQ 折叠 ---
  document.querySelectorAll('.faq-q').forEach(function(q) {
    q.addEventListener('click', function() {
      this.parentElement.classList.toggle('open');
    });
  });
});

// --- 提示词过滤 ---
var currentFilter = 'all';

function filterByTag(tag, btn) {
  currentFilter = tag;

  // 更新按钮状态
  document.querySelectorAll('.filter-tag').forEach(function(b) {
    b.classList.remove('active');
  });
  if (btn) btn.classList.add('active');

  applyFilters();
}

function filterPrompts() {
  applyFilters();
}

function applyFilters() {
  var searchTerm = (document.getElementById('prompt-search') || {}).value || '';
  searchTerm = searchTerm.toLowerCase().trim();

  var cards = document.querySelectorAll('#prompts-container .prompt-card');
  var visibleCount = 0;

  cards.forEach(function(card) {
    var tags = card.getAttribute('data-tags') || '';
    var text = card.textContent.toLowerCase();

    var matchTag = (currentFilter === 'all') || tags.split(' ').indexOf(currentFilter) >= 0;
    var matchSearch = !searchTerm || text.indexOf(searchTerm) >= 0;

    if (matchTag && matchSearch) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
}

// --- 复制提示词 ---
function copyPrompt(btn) {
  var card = btn.closest('.prompt-card');
  var pre = card.querySelector('pre');
  var text = pre.textContent;

  navigator.clipboard.writeText(text).then(function() {
    var originalHTML = btn.innerHTML;
    btn.innerHTML = '✅ 已复制！';
    btn.classList.add('copied');

    setTimeout(function() {
      btn.innerHTML = originalHTML;
      btn.classList.remove('copied');
    }, 2000);
  }).catch(function() {
    // 降级方案
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      var originalHTML = btn.innerHTML;
      btn.innerHTML = '✅ 已复制！';
      btn.classList.add('copied');
      setTimeout(function() {
        btn.innerHTML = originalHTML;
        btn.classList.remove('copied');
      }, 2000);
    } catch (e) {
      alert('复制失败，请手动选择提示词文本后 Ctrl+C 复制');
    }
    document.body.removeChild(textarea);
  });
}
