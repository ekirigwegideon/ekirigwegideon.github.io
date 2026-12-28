// Only the lab page has an event viewer.
const viewer = document.querySelector('#event');
if (viewer) {
  const samples = [
    ['IAMUser', 'Success', 'The identity is an IAM user. This rule only covers root.'],
    ['Root', 'Failure', 'The sign-in failed. A separate rule could track failed attempts.'],
    ['Root', 'Success', 'A successful root sign-in warrants review. Confirm who used the account and why.']
  ];
  const next = document.querySelector('#next');
  const result = document.querySelector('#result');
  const buttons = document.querySelectorAll('#answers button');
  let index = 0, score = 0;
  function showEvent() {
    const [type, outcome, reason] = samples[index];
    const record = {
      eventName: 'ConsoleLogin',
      userIdentity: { type },
      responseElements: { ConsoleLogin: outcome }
    };
    const match = record.eventName === 'ConsoleLogin' &&
      record.userIdentity.type === 'Root' &&
      record.responseElements.ConsoleLogin === 'Success';
    document.querySelector('#count').textContent = 'Event ' + (index + 1) + ' / 3';
    viewer.textContent = JSON.stringify(record, null, 2);
    result.textContent = '';
    next.hidden = true;
    buttons.forEach((button, i) => {
      button.disabled = false;
      button.onclick = () => {
        const correct = (i === 0) === match;
        if (correct) score++;
        buttons.forEach(b => b.disabled = true);
        result.textContent = (correct ? 'Correct. ' : 'Review this one. ') + reason + ' Score ' + score + '/' + (index + 1);
        next.textContent = index === 2 ? 'Try again' : 'Next event →';
        next.hidden = false;
        next.focus();
      };
    });
  }
  next.onclick = () => {
    index = (index + 1) % samples.length;
    if (!index) score = 0;
    showEvent();
    buttons[0].focus();
  };
  showEvent();
}
