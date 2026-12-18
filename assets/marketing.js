'use strict';
(() => {
  const bar = document.getElementById('bar');
  const updateBar = () => bar?.classList.toggle('scrolled', window.scrollY > 16);
  updateBar();
  window.addEventListener('scroll', updateBar, {passive:true});
  document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  const form = document.getElementById('project-brief');
  if (!form) return;
  const output = document.getElementById('brief-result');
  const status = document.getElementById('brief-status');
  const text = document.getElementById('brief-text');
  const goal = form.elements.namedItem('goal');
  const goalMessage = '해결하고 싶은 문제를 입력해 주세요.';
  // 빈 칸 안내가 브라우저 언어(영어 등)로 나오지 않게 한국어로 고정한다.
  goal.addEventListener('invalid', () => { if (goal.validity.valueMissing) goal.setCustomValidity(goalMessage); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!goal.value.trim()) { goal.setCustomValidity(goalMessage); goal.reportValidity(); return; }
    const data = new FormData(form);
    const body = ['[JISOAR 프로젝트 문의]', '', '제작 분야: ' + data.get('service'), '해결하고 싶은 문제: ' + data.get('goal'), '희망 일정: ' + (data.get('schedule') || '상담 후 결정'), '예산 범위: ' + (data.get('budget') || '상담 후 결정'), '참고 링크: ' + (data.get('reference') || '없음')].join('\n');
    text.value = body;
    const email = document.getElementById('brief-email');
    const subject = 'mailto:contact@jisoar.com?subject=' + encodeURIComponent('[JISOAR] ' + data.get('service') + ' 문의');
    const mailto = subject + '&body=' + encodeURIComponent(body);
    const longMessage = mailto.length > 1800;
    email.href = longMessage ? subject : mailto;
    output.hidden = false;
    status.textContent = longMessage
      ? '초안이 길어 이메일에 자동 입력하지 않습니다. 아래 내용을 복사한 뒤 이메일 또는 카카오톡에 붙여넣어 주세요.'
      : '문의 내용을 확인해 주세요. 아직 전송되지 않았습니다.';
    text.focus();
  });
  form.addEventListener('input', () => { goal.setCustomValidity(''); output.hidden = true; status.textContent = ''; });
  document.getElementById('brief-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text.value); status.textContent = '복사했습니다. 아직 전송되지 않았습니다. 이메일이나 카카오톡에 붙여넣은 뒤 직접 보내 주세요.'; }
    catch { text.focus(); text.select(); status.textContent = '자동 복사를 사용할 수 없습니다. 선택된 내용을 직접 복사한 뒤 이메일이나 카카오톡으로 보내 주세요. 아직 전송되지 않았습니다.'; }
  });
})();
