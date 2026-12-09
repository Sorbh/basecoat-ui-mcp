<!-- Source: https://basecoatui.com/components/questionnaire.md (Basecoat 1.4.5, MIT License) -->

# Questionnaire

Guide someone through a short form, one question at a time.

<ol id="toaster" class="toaster" role="list" aria-label="Notifications" data-not-typeset></ol>

```html
<form class="questionnaire" id="questionnaire-demo">
  <output aria-label="Question progress"></output>
  <fieldset name="step-direction" data-required aria-describedby="demo-answer-error">
    <legend>What should the agent build next?</legend>
    <p>Choose a direction or describe another task.</p>
    <label>
      <input class="input" type="radio" name="direction" value="tool-calls" aria-keyshortcuts="A" />
      <span class="font-medium">Tool call timeline<small>Show what the agent ran and what came back.</small></span>
      <kbd aria-hidden="true">A</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="direction" value="approvals" aria-keyshortcuts="B" />
      <span class="font-medium">Approval checkpoints<small>Ask before sensitive or destructive actions.</small></span>
      <kbd aria-hidden="true">B</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="direction" value="handoffs" aria-keyshortcuts="C" />
      <span class="font-medium">Sub-agent handoffs<small>Make delegated work and results easier to follow.</small></span>
      <kbd aria-hidden="true">C</kbd>
    </label>
    <input class="input mt-2" name="direction-text" aria-label="Describe another feature…" placeholder="Describe another feature…" />
    <p id="demo-answer-error" role="alert" class="empty:hidden"></p>
  </fieldset>
  <fieldset name="step-signals" data-optional>
    <legend>What should every progress update include?</legend>
    <p>Select all that apply, or skip this question.</p>
    <label>
      <input class="input" type="checkbox" name="signals" value="progress" aria-keyshortcuts="A" />
      <span>Progress</span>
      <kbd aria-hidden="true">A</kbd>
    </label>
    <label>
      <input class="input" type="checkbox" name="signals" value="decisions" aria-keyshortcuts="B" />
      <span>Decisions</span>
      <kbd aria-hidden="true">B</kbd>
    </label>
    <label>
      <input class="input" type="checkbox" name="signals" value="risks" aria-keyshortcuts="C" />
      <span>Risks</span>
      <kbd aria-hidden="true">C</kbd>
    </label>
    <label>
      <input class="input" type="checkbox" name="signals" value="next step" aria-keyshortcuts="D" />
      <span>Next step</span>
      <kbd aria-hidden="true">D</kbd>
    </label>
  </fieldset>
  <fieldset name="step-timing">
    <legend>When should work begin?</legend>
    <p>Choose when the agent should begin the work.</p>
    <label>
      <input class="input" type="radio" name="timing" value="now" required aria-keyshortcuts="A" />
      <span>Start now</span>
      <kbd aria-hidden="true">A</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="timing" value="next-cycle" aria-keyshortcuts="B" />
      <span>Next development cycle</span>
      <kbd aria-hidden="true">B</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="timing" value="backlog" aria-keyshortcuts="C" />
      <span>Add it to the backlog</span>
      <kbd aria-hidden="true">C</kbd>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <div class="ms-auto flex items-center gap-2">
  <button type="button" class="btn" data-variant="outline" data-skip>Skip</button>
      <button type="button" class="btn" data-next>Next</button>
      <button type="submit" class="btn">Save plan</button>
    </div>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-demo');
  form.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select, textarea, input:not([type=radio],[type=checkbox])')) return;
    const input = Array.from(form.querySelectorAll('fieldset:not([hidden]) input[aria-keyshortcuts]'))
      .find(input => input.getAttribute('aria-keyshortcuts') === event.key.toUpperCase());
    if (input) { event.preventDefault(); input.focus(); input.click(); }
  });
  function groupAnswered(step, report) {
    if (!step.hasAttribute('data-required')) return true;
    const inputs = Array.from(step.querySelectorAll('input'));
    if (inputs.some(input => input.matches('[type=radio], [type=checkbox]') ? input.checked : input.value.trim())) return true;
    if (report) {
      inputs[0].focus();
      step.querySelector('[role=alert]').textContent = 'Choose an answer before continuing.';
    }
    return false;
  }
  form.addEventListener('input', event => {
    const step = event.target.closest('fieldset[data-required]');
    if (step && groupAnswered(step, false)) step.querySelector('[role=alert]').textContent = '';
  });
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    if (!groupAnswered(step, report)) return false;
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    skip.hidden = !step.hasAttribute('data-optional');
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  const skip = form.querySelector('[data-skip]');
  skip.addEventListener('click', () => {
    for (const input of current.querySelectorAll('input')) {
      if (input.matches('[type="radio"], [type="checkbox"]')) input.checked = false;
      else input.value = '';
    }
    show(steps()[steps().indexOf(current) + 1]);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Agent plan saved',
      description: 'Direction: ' + ([answers.get('direction'), answers.get('direction-text')].filter(Boolean).join(', ') || 'None') + ' · ' +
        'Progress signals: ' + (answers.getAll('signals').join(', ') || 'None') + ' · ' +
        'Timing: ' + answers.get('timing'),
    });
  });
  show(steps()[0], false);
}
</script>
```

## Usage

Use a native form with a fieldset and legend for each question. The Basecoat stylesheet supplies the shared choice layout. A single question can submit without JavaScript.

```html
<form class="questionnaire" method="post">
  <fieldset>
    <legend>What should we review?</legend>
    <label><input class="input" type="radio" name="review" value="code" required /><span>Code</span></label>
    <label><input class="input" type="radio" name="review" value="docs" /><span>Documentation</span></label>
  </fieldset>
  <footer><button class="btn ms-auto" type="submit">Submit</button></footer>
</form>
```

The examples include their own scripts for step navigation, keyboard shortcuts, and validation. To show the submitted answers, the demos require [Toast](https://basecoatui.com/components/toast#usage). Follow its Usage instructions once per page and give the toaster the ID `toaster`. You can also replace the toast handler with your own submission code.

### HTML structure

<dl>
  <dt><code>&lt;form class="questionnaire"&gt;</code></dt>
  <dd>
    Groups the questions and submits the named controls.
    <dl>
      <dt><code>&lt;fieldset&gt;</code></dt>
      <dd>
        Groups the controls for one question.
        <dl>
          <dt><code>&lt;legend&gt;</code></dt>
          <dd>The question text.</dd>
          <dt><code>&lt;label&gt;</code></dt>
          <dd>For a choice row, wrap the input and a span containing its answer. An optional kbd displays the shortcut.</dd>
        </dl>
      </dd>
      <dt><code>&lt;footer&gt;</code></dt>
      <dd>Holds the example’s navigation or submit buttons.</dd>
    </dl>
  </dd>
</dl>

## Examples

### Multiple selection

```html
<form class="questionnaire" id="questionnaire-multiple">
  <fieldset name="step-context" data-required aria-describedby="multiple-answer-error">
    <legend>What context should the agent inspect?</legend>
    <p>Select every source that may affect the implementation.</p>
    <label>
      <input class="input" type="checkbox" name="context" value="source" aria-keyshortcuts="A" />
      <span>Relevant source files</span>
      <kbd aria-hidden="true">A</kbd>
    </label>
    <label>
      <input class="input" type="checkbox" name="context" value="tests" aria-keyshortcuts="B" />
      <span>Existing tests</span>
      <kbd aria-hidden="true">B</kbd>
    </label>
    <label>
      <input class="input" type="checkbox" name="context" value="docs" aria-keyshortcuts="C" />
      <span>Architecture documentation</span>
      <kbd aria-hidden="true">C</kbd>
    </label>
    <label>
      <input class="input" type="checkbox" name="context" value="history" aria-keyshortcuts="D" />
      <span>Recent commit history</span>
      <kbd aria-hidden="true">D</kbd>
    </label>
    <p id="multiple-answer-error" role="alert" class="empty:hidden"></p>
  </fieldset>
  <footer>
    <button type="submit" class="btn ms-auto">Share context</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-multiple');
  form.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select, textarea, input:not([type=radio],[type=checkbox])')) return;
    const input = Array.from(form.querySelectorAll('fieldset:not([hidden]) input[aria-keyshortcuts]'))
      .find(input => input.getAttribute('aria-keyshortcuts') === event.key.toUpperCase());
    if (input) { event.preventDefault(); input.focus(); input.click(); }
  });
  function groupAnswered(step, report) {
    if (!step.hasAttribute('data-required')) return true;
    const inputs = Array.from(step.querySelectorAll('input'));
    if (inputs.some(input => input.matches('[type=radio], [type=checkbox]') ? input.checked : input.value.trim())) return true;
    if (report) {
      inputs[0].focus();
      step.querySelector('[role=alert]').textContent = 'Choose an answer before continuing.';
    }
    return false;
  }
  form.addEventListener('input', event => {
    const step = event.target.closest('fieldset[data-required]');
    if (step && groupAnswered(step, false)) step.querySelector('[role=alert]').textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!groupAnswered(form.querySelector("fieldset"), true)) return;
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Context selected',
      description: 'Context: ' + (answers.getAll('context').join(', ') || 'None'),
    });
  });
}
</script>
```

### Freeform answer

```html
<form class="questionnaire" id="questionnaire-freeform">
  <fieldset name="step-approach" data-required aria-describedby="freeform-answer-error">
    <legend>How should the agent approach this refactor?</legend>
    <p>Choose a strategy or write a more specific instruction.</p>
    <label>
      <input class="input" type="radio" name="approach" value="incremental" aria-keyshortcuts="A" />
      <span>Make the smallest safe change</span>
      <kbd aria-hidden="true">A</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="approach" value="module" aria-keyshortcuts="B" />
      <span>Refactor one module at a time</span>
      <kbd aria-hidden="true">B</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="approach" value="rewrite" aria-keyshortcuts="C" />
      <span>Replace the implementation completely</span>
      <kbd aria-hidden="true">C</kbd>
    </label>
    <input class="input mt-2" name="approach-text" aria-label="Describe another approach…" placeholder="Describe another approach…" />
    <p id="freeform-answer-error" role="alert" class="empty:hidden"></p>
  </fieldset>
  <footer>
    <button type="submit" class="btn ms-auto">Use this approach</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-freeform');
  form.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select, textarea, input:not([type=radio],[type=checkbox])')) return;
    const input = Array.from(form.querySelectorAll('fieldset:not([hidden]) input[aria-keyshortcuts]'))
      .find(input => input.getAttribute('aria-keyshortcuts') === event.key.toUpperCase());
    if (input) { event.preventDefault(); input.focus(); input.click(); }
  });
  function groupAnswered(step, report) {
    if (!step.hasAttribute('data-required')) return true;
    const inputs = Array.from(step.querySelectorAll('input'));
    if (inputs.some(input => input.matches('[type=radio], [type=checkbox]') ? input.checked : input.value.trim())) return true;
    if (report) {
      inputs[0].focus();
      step.querySelector('[role=alert]').textContent = 'Choose an answer before continuing.';
    }
    return false;
  }
  form.addEventListener('input', event => {
    const step = event.target.closest('fieldset[data-required]');
    if (step && groupAnswered(step, false)) step.querySelector('[role=alert]').textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!groupAnswered(form.querySelector("fieldset"), true)) return;
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Approach selected',
      description: 'Approach: ' + ([answers.get('approach'), answers.get('approach-text')].filter(Boolean).join(', ') || 'None'),
    });
  });
}
</script>
```

### Explicit skip

```html
<form class="questionnaire" id="questionnaire-skip">
  <output aria-label="Question progress"></output>
  <fieldset name="step-task">
    <legend>What kind of change is this?</legend>
    <p>Choose the category that best describes the work.</p>
    <label>
      <input class="input" type="radio" name="task" value="feature" required />
      <span>New feature</span>
    </label>
    <label>
      <input class="input" type="radio" name="task" value="fix" />
      <span>Bug fix</span>
    </label>
    <label>
      <input class="input" type="radio" name="task" value="refactor" />
      <span>Refactor</span>
    </label>
  </fieldset>
  <fieldset name="step-constraints" data-optional>
    <legend>Are there any implementation constraints?</legend>
    <p>Answer if needed, or intentionally skip this question.</p>
    <label>
      <input class="input" type="radio" name="constraints" value="no-dependencies" />
      <span>Do not add dependencies</span>
    </label>
    <label>
      <input class="input" type="radio" name="constraints" value="no-migrations" />
      <span>Do not change the database</span>
    </label>
    <label>
      <input class="input" type="radio" name="constraints" value="preserve-api" />
      <span>Preserve the public API</span>
    </label>
    <input class="input mt-2" name="constraints-text" aria-label="Describe another constraint…" placeholder="Describe another constraint…" />
  </fieldset>
  <fieldset name="step-review">
    <legend>How should the work be reviewed?</legend>
    <p>Choose the checks the agent should complete before handoff.</p>
    <label>
      <input class="input" type="radio" name="review" value="tests" required />
      <span>Run the test suite</span>
    </label>
    <label>
      <input class="input" type="radio" name="review" value="diff" />
      <span>Review the final diff</span>
    </label>
    <label>
      <input class="input" type="radio" name="review" value="both" />
      <span>Tests and diff review</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <div class="ms-auto flex items-center gap-2">
  <button type="button" class="btn" data-variant="outline" data-skip>Skip</button>
      <button type="button" class="btn" data-next>Next</button>
      <button type="submit" class="btn">Submit brief</button>
    </div>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-skip');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    skip.hidden = !step.hasAttribute('data-optional');
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    onStep(step, index, items.length);
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  const skip = form.querySelector('[data-skip]');
  skip.addEventListener('click', () => {
    for (const input of current.querySelectorAll('input')) {
      if (input.matches('[type="radio"], [type="checkbox"]')) input.checked = false;
      else input.value = '';
    }
    show(steps()[steps().indexOf(current) + 1]);
  });
  let skipped = false;
  function onStep(step, index, count) {
    if (step.name === 'step-constraints') skipped = false;
  }
  form.querySelector('[data-skip]').addEventListener('click', () => { skipped = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Agent brief submitted',
      description: 'Task: ' + answers.get('task') + ' · ' +
        'Constraints: ' + ([answers.get('constraints'), answers.get('constraints-text')].filter(Boolean).join(', ') || (skipped ? 'Skipped' : 'None')) + ' · ' +
        'Review: ' + answers.get('review'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Shortcuts

```html
<form class="questionnaire" id="questionnaire-shortcuts" data-shortcuts="letters">
  <label class="justify-self-end"><span class="sr-only">Shortcut style</span><select class="select" onchange="this.form.dataset.shortcuts = this.value; this.form.querySelectorAll('kbd').forEach((key, i) => { key.hidden = !this.value; key.textContent = this.value === 'letters' ? String.fromCharCode(65 + i) : i + 1; const input = key.parentElement.querySelector('input'); if (this.value) input.setAttribute('aria-keyshortcuts', key.textContent); else input.removeAttribute('aria-keyshortcuts'); })"><option value="letters">Letters</option><option value="numbers">Numbers</option><option value="">No shortcuts</option></select></label>
  <fieldset name="step-action">
    <legend>What should the agent do next?</legend>
    <p>Use the displayed shortcut or navigate with the keyboard.</p>
    <label>
      <input class="input" type="radio" name="action" value="inspect" required aria-keyshortcuts="A" />
      <span>Inspect the implementation</span>
      <kbd aria-hidden="true">A</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="action" value="tests" aria-keyshortcuts="B" />
      <span>Run the relevant tests</span>
      <kbd aria-hidden="true">B</kbd>
    </label>
    <label>
      <input class="input" type="radio" name="action" value="patch" aria-keyshortcuts="C" />
      <span>Prepare the patch</span>
      <kbd aria-hidden="true">C</kbd>
    </label>
  </fieldset>
  <footer>
    <button type="submit" class="btn ms-auto">Confirm action</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-shortcuts');
  form.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select, textarea, input:not([type=radio],[type=checkbox])')) return;
    const input = Array.from(form.querySelectorAll('fieldset:not([hidden]) input[aria-keyshortcuts]'))
      .find(input => input.getAttribute('aria-keyshortcuts') === event.key.toUpperCase());
    if (input) { event.preventDefault(); input.focus(); input.click(); }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Next action selected',
      description: 'Action: ' + answers.get('action') + ' · ' +
        'Shortcuts: ' + form.dataset.shortcuts,
    });
  });
}
</script>
```

### Custom validation

```html
<form class="questionnaire card relative" id="questionnaire-validation">
  <div class="absolute end-4 top-4 text-xs text-muted-foreground"><output aria-label="Question progress">1 / 2</output></div>
  <fieldset class="px-4" name="step-detail">
    <legend class="pe-24">How much detail should the answer include?</legend>
    <p>Choose the response depth.</p>
    <label>
      <input class="input" type="radio" name="detail" value="summary" required />
      <span>Concise summary</span>
    </label>
    <label>
      <input class="input" type="radio" name="detail" value="complete" />
      <span>Complete answer</span>
    </label>
    <p role="alert" class="text-destructive empty:hidden"></p>
  </fieldset>
  <fieldset class="px-4" name="step-audience">
    <legend class="pe-24">Who will read the answer?</legend>
    <p>Public answers require complete context.</p>
    <label>
      <input class="input" type="radio" name="audience" value="team" required />
      <span>My team</span>
    </label>
    <label>
      <input class="input" type="radio" name="audience" value="public" />
      <span>Public audience</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-next>Next</button>
    <button type="submit" class="btn ms-auto">Validate answers</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-validation');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  const error = form.querySelector('[role="alert"]');
  form.addEventListener('input', () => { error.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    if (form.elements.detail.value === 'summary' && form.elements.audience.value === 'public') {
      show(form.elements['step-detail']);
      error.textContent = 'Public answers need enough context. Choose a complete answer.';
      return;
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Agent response configured',
      description: 'Detail: ' + answers.get('detail') + ' · ' +
        'Audience: ' + answers.get('audience'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Controlled navigation

```html
<form class="questionnaire" id="questionnaire-controlled">
  <div class="flex justify-end text-sm text-muted-foreground"><output>Current checkpoint: Change scope</output></div>
  <output aria-label="Question progress"></output>
  <fieldset name="step-scope">
    <legend>What may the agent change?</legend>
    <p>The host stores the active checkpoint while Questionnaire navigates.</p>
    <label>
      <input class="input" type="radio" name="scope" value="component" required />
      <span>Only the target component</span>
    </label>
    <label>
      <input class="input" type="radio" name="scope" value="tests" />
      <span>Component and related tests</span>
    </label>
    <label>
      <input class="input" type="radio" name="scope" value="feature" />
      <span>The complete feature area</span>
    </label>
  </fieldset>
  <fieldset name="step-checks">
    <legend>Which verification level should it use?</legend>
    <label>
      <input class="input" type="radio" name="checks" value="targeted" required />
      <span>Targeted tests</span>
    </label>
    <label>
      <input class="input" type="radio" name="checks" value="package" />
      <span>Package tests and typecheck</span>
    </label>
    <label>
      <input class="input" type="radio" name="checks" value="full" />
      <span>Full workspace verification</span>
    </label>
  </fieldset>
  <fieldset name="step-output">
    <legend>What should the agent return when finished?</legend>
    <label>
      <input class="input" type="radio" name="output" value="summary" required />
      <span>Concise summary</span>
    </label>
    <label>
      <input class="input" type="radio" name="output" value="diff" />
      <span>Summary with changed files</span>
    </label>
    <label>
      <input class="input" type="radio" name="output" value="handoff" />
      <span>Detailed implementation handoff</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-next>Next</button>
    <button type="submit" class="btn ms-auto">Save workflow</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-controlled');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    onStep(step, index, items.length);
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  const labels = ['Change scope', 'Verification', 'Final output'];
  function onStep(step, index, count) {
    form.querySelector('div > output').value = 'Current checkpoint: ' + labels[index];
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Agent workflow configured',
      description: 'Scope: ' + answers.get('scope') + ' · ' +
        'Verification: ' + answers.get('checks') + ' · ' +
        'Output: ' + answers.get('output'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Resume

```html
<form class="questionnaire" id="questionnaire-resume">
  <output aria-label="Question progress"></output>
  <fieldset name="step-change">
    <legend>What kind of migration is this?</legend>
    <p>This answer was saved during the previous session.</p>
    <label>
      <input class="input" type="radio" name="change" value="incremental" checked required />
      <span>Incremental migration</span>
    </label>
    <label>
      <input class="input" type="radio" name="change" value="cutover" />
      <span>Single cutover</span>
    </label>
  </fieldset>
  <fieldset name="step-verification" data-required aria-describedby="resume-answer-error">
    <legend>How should the migration be verified?</legend>
    <p>These checks were selected during the previous session.</p>
    <label>
      <input class="input" type="checkbox" name="verification" value="tests" checked />
      <span>Run migration tests</span>
    </label>
    <label>
      <input class="input" type="checkbox" name="verification" value="typecheck" checked />
      <span>Run the typecheck</span>
    </label>
    <label>
      <input class="input" type="checkbox" name="verification" value="manual" />
      <span>Perform a manual smoke test</span>
    </label>
    <p id="resume-answer-error" role="alert" class="empty:hidden"></p>
  </fieldset>
  <fieldset name="step-notes" data-optional>
    <legend>Anything else the agent should remember?</legend>
    <p>This note was saved with the draft.</p>
    <input class="input mt-2" name="notes-text" aria-label="Saved migration note" placeholder="Saved migration note" value="Keep the existing public API stable." />
  </fieldset>
  <footer>
    <button type="reset" class="btn" data-variant="outline">Reset changes</button>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-next>Next</button>
    <button type="submit" class="btn ms-auto">Update draft</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-resume');
  function groupAnswered(step, report) {
    if (!step.hasAttribute('data-required')) return true;
    const inputs = Array.from(step.querySelectorAll('input'));
    if (inputs.some(input => input.matches('[type=radio], [type=checkbox]') ? input.checked : input.value.trim())) return true;
    if (report) {
      inputs[0].focus();
      step.querySelector('[role=alert]').textContent = 'Choose an answer before continuing.';
    }
    return false;
  }
  form.addEventListener('input', event => {
    const step = event.target.closest('fieldset[data-required]');
    if (step && groupAnswered(step, false)) step.querySelector('[role=alert]').textContent = '';
  });
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    if (!groupAnswered(step, report)) return false;
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Draft updated',
      description: 'Migration: ' + answers.get('change') + ' · ' +
        'Verification: ' + (answers.getAll('verification').join(', ') || 'None') + ' · ' +
        'Notes: ' + (answers.get('notes-text') || 'None'),
    });
  });
  form.addEventListener('reset', () => {
    show(form.elements['step-verification']);
    document.getElementById('toaster').toast({ category: null, title: 'Saved answers restored' });
  });
  show(form.elements['step-verification'], false);
}
</script>
```

### Conditional items

```html
<form class="questionnaire" id="questionnaire-conditional">
  <output aria-label="Question progress"></output>
  <fieldset name="step-runtime">
    <legend>Where should the agent run?</legend>
    <p>Cloud runs add an environment question to this flow.</p>
    <label>
      <input class="input" type="radio" name="runtime" value="local" checked required />
      <span>Local workspace</span>
    </label>
    <label>
      <input class="input" type="radio" name="runtime" value="cloud" />
      <span>Cloud workspace</span>
    </label>
  </fieldset>
  <fieldset name="step-environment" disabled>
    <legend>Which cloud environment should it use?</legend>
    <label>
      <input class="input" type="radio" name="environment" value="preview" required />
      <span>Preview</span>
    </label>
    <label>
      <input class="input" type="radio" name="environment" value="staging" />
      <span>Staging</span>
    </label>
    <label>
      <input class="input" type="radio" name="environment" value="isolated" />
      <span>Isolated sandbox</span>
    </label>
  </fieldset>
  <fieldset name="step-approval">
    <legend>When should the agent request approval?</legend>
    <label>
      <input class="input" type="radio" name="approval" value="writes" required />
      <span>Before writing files</span>
    </label>
    <label>
      <input class="input" type="radio" name="approval" value="commands" />
      <span>Before running commands</span>
    </label>
    <label>
      <input class="input" type="radio" name="approval" value="sensitive" />
      <span>Only for sensitive actions</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-next>Next</button>
    <button type="submit" class="btn ms-auto">Save execution plan</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-conditional');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  form.addEventListener('change', () => {
    form.elements['step-environment'].disabled = form.elements.runtime.value !== 'cloud';
    show(current, false);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Execution plan saved',
      description: 'Runtime: ' + answers.get('runtime') + ' · ' +
        'Environment: ' + (answers.get('environment') || 'Not applicable') + ' · ' +
        'Approval: ' + answers.get('approval'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Navigation state

```html
<form class="questionnaire" id="questionnaire-navigation-state">
  <output aria-label="Question progress"></output>
  <fieldset name="step-permission">
    <legend>What may the agent modify?</legend>
    <p>Next is intentionally disabled until an answer is selected.</p>
    <label>
      <input class="input" type="radio" name="permission" value="files" required />
      <span>Project files</span>
    </label>
    <label>
      <input class="input" type="radio" name="permission" value="tests" />
      <span>Project files and tests</span>
    </label>
    <label>
      <input class="input" type="radio" name="permission" value="config" />
      <span>Files, tests, and configuration</span>
    </label>
  </fieldset>
  <fieldset name="step-verification">
    <legend>What must pass before completion?</legend>
    <label>
      <input class="input" type="radio" name="verification" value="tests" required />
      <span>Tests</span>
    </label>
    <label>
      <input class="input" type="radio" name="verification" value="types" />
      <span>Tests and types</span>
    </label>
    <label>
      <input class="input" type="radio" name="verification" value="all" />
      <span>Tests, types, and visual QA</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-variant="secondary" data-next disabled>Next</button>
    <button type="submit" class="btn ms-auto" disabled>Save permissions</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-navigation-state');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    onStep(step, index, items.length);
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  function update() {
    const unanswered = !form.querySelector('fieldset:not([hidden]) input:checked');
    form.querySelector('[data-next]').disabled = unanswered;
    form.querySelector('[type="submit"]').disabled = unanswered;
  }
  form.addEventListener('input', update);
  const onStep = update;
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Permissions saved',
      description: 'Permission: ' + answers.get('permission') + ' · ' +
        'Verification: ' + answers.get('verification'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Custom progress

```html
<form class="questionnaire" id="questionnaire-progress">
  <div class="w-full">
    <div aria-hidden="true" class="mb-2 flex gap-1.5">
      <span class="h-1.5 flex-1 rounded-full bg-primary"></span>
      <span class="h-1.5 flex-1 rounded-full bg-muted"></span>
      <span class="h-1.5 flex-1 rounded-full bg-muted"></span>
      <span class="h-1.5 flex-1 rounded-full bg-muted"></span>
    </div>
    <output class="text-xs font-medium text-muted-foreground">Checkpoint 1 of 4</output>
  </div>
  <fieldset name="step-scope">
    <legend>How large is the change?</legend>
    <label>
      <input class="input" type="radio" name="scope" value="small" required />
      <span>Small patch</span>
    </label>
    <label>
      <input class="input" type="radio" name="scope" value="medium" />
      <span>Feature-sized change</span>
    </label>
    <label>
      <input class="input" type="radio" name="scope" value="large" />
      <span>Cross-package change</span>
    </label>
  </fieldset>
  <fieldset name="step-strategy">
    <legend>How should commits be organized?</legend>
    <label>
      <input class="input" type="radio" name="strategy" value="single" required />
      <span>Single commit</span>
    </label>
    <label>
      <input class="input" type="radio" name="strategy" value="logical" />
      <span>Logical commits</span>
    </label>
    <label>
      <input class="input" type="radio" name="strategy" value="squash" />
      <span>Squash before review</span>
    </label>
  </fieldset>
  <fieldset name="step-tests">
    <legend>Which tests should run?</legend>
    <label>
      <input class="input" type="radio" name="tests" value="targeted" required />
      <span>Targeted tests</span>
    </label>
    <label>
      <input class="input" type="radio" name="tests" value="package" />
      <span>Package suite</span>
    </label>
    <label>
      <input class="input" type="radio" name="tests" value="workspace" />
      <span>Full workspace</span>
    </label>
  </fieldset>
  <fieldset name="step-delivery">
    <legend>How should the work be delivered?</legend>
    <label>
      <input class="input" type="radio" name="delivery" value="patch" required />
      <span>Patch only</span>
    </label>
    <label>
      <input class="input" type="radio" name="delivery" value="commit" />
      <span>Committed locally</span>
    </label>
    <label>
      <input class="input" type="radio" name="delivery" value="branch" />
      <span>Push a review branch</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-next>Next</button>
    <button type="submit" class="btn ms-auto">Finish plan</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-progress');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    onStep(step, index, items.length);
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  function onStep(step, index, count) {
    form.querySelector('output').value = 'Checkpoint ' + (index + 1) + ' of ' + count;
    form.querySelectorAll('[aria-hidden="true"] > span').forEach((bar, i) => {
      bar.classList.toggle('bg-primary', i <= index);
      bar.classList.toggle('bg-muted', i > index);
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Pull request plan ready',
      description: 'Scope: ' + answers.get('scope') + ' · ' +
        'Commits: ' + answers.get('strategy') + ' · ' +
        'Tests: ' + answers.get('tests') + ' · ' +
        'Delivery: ' + answers.get('delivery'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Animated items

```html
<form class="questionnaire" id="questionnaire-animated">
  <output aria-label="Question progress"></output>
  <fieldset name="step-task">
    <legend>What should the agent do?</legend>
    <p>Choose the task for this run.</p>
    <label>
      <input class="input" type="radio" name="task" value="implement" required />
      <span>Implement the requested change</span>
    </label>
    <label>
      <input class="input" type="radio" name="task" value="debug" />
      <span>Debug the current behavior</span>
    </label>
    <label>
      <input class="input" type="radio" name="task" value="review" />
      <span>Review the implementation</span>
    </label>
  </fieldset>
  <fieldset name="step-review">
    <legend>How should the work be reviewed?</legend>
    <p>Select the verification depth.</p>
    <label>
      <input class="input" type="radio" name="review" value="targeted" required />
      <span>Targeted checks</span>
    </label>
    <label>
      <input class="input" type="radio" name="review" value="complete" />
      <span>Complete test suite</span>
    </label>
    <label>
      <input class="input" type="radio" name="review" value="manual" />
      <span>Tests and manual QA</span>
    </label>
  </fieldset>
  <fieldset name="step-delivery">
    <legend>How should the result be delivered?</legend>
    <p>Choose the final handoff format.</p>
    <label>
      <input class="input" type="radio" name="delivery" value="summary" required />
      <span>Concise summary</span>
    </label>
    <label>
      <input class="input" type="radio" name="delivery" value="diff" />
      <span>Summary and changed files</span>
    </label>
    <label>
      <input class="input" type="radio" name="delivery" value="handoff" />
      <span>Detailed review handoff</span>
    </label>
  </fieldset>
  <footer>
    <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
    <button type="button" class="btn ms-auto" data-next>Next</button>
    <button type="submit" class="btn ms-auto">Save workflow</button>
  </footer>
</form>
<script>
{
  const form = document.getElementById('questionnaire-animated');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    onStep(step, index, items.length);
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  function onStep(step, index, count) {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) step.animate([{ opacity: 0 }, { opacity: 1 }], 180);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Agent workflow saved',
      description: 'Task: ' + answers.get('task') + ' · ' +
        'Review: ' + answers.get('review') + ' · ' +
        'Delivery: ' + answers.get('delivery'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Card

```html
<form class="questionnaire card relative" id="questionnaire-card">
    <output class="absolute end-4 top-4" aria-label="Question progress"></output>
    <fieldset class="px-4" name="step-task">
      <legend class="pe-24">What should the agent work on?</legend>
      <p>Choose the task that should be handled next.</p>
      <label>
        <input class="input" type="radio" name="task" value="fix" required aria-keyshortcuts="A" />
        <span>Fix the failing tests</span>
        <kbd aria-hidden="true">A</kbd>
      </label>
      <label>
        <input class="input" type="radio" name="task" value="refactor" aria-keyshortcuts="B" />
        <span>Refactor the data layer</span>
        <kbd aria-hidden="true">B</kbd>
      </label>
      <label>
        <input class="input" type="radio" name="task" value="docs" aria-keyshortcuts="C" />
        <span>Update the integration guide</span>
        <kbd aria-hidden="true">C</kbd>
      </label>
    </fieldset>
    <fieldset class="px-4" name="step-output">
      <legend class="pe-24">What should the final handoff include?</legend>
      <p>Pick the level of detail needed for review.</p>
      <label>
        <input class="input" type="radio" name="output" value="summary" required aria-keyshortcuts="A" />
        <span>Summary only</span>
        <kbd aria-hidden="true">A</kbd>
      </label>
      <label>
        <input class="input" type="radio" name="output" value="files" aria-keyshortcuts="B" />
        <span>Summary and changed files</span>
        <kbd aria-hidden="true">B</kbd>
      </label>
      <label>
        <input class="input" type="radio" name="output" value="review" aria-keyshortcuts="C" />
        <span>Full review handoff</span>
        <kbd aria-hidden="true">C</kbd>
      </label>
    </fieldset>
    <footer>
      <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
      <button type="button" class="btn ms-auto" data-next>Next</button>
      <button type="submit" class="btn ms-auto">Create task</button>
    </footer>
  </form>
<script>
{
  const form = document.getElementById('questionnaire-card');
  form.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select, textarea, input:not([type=radio],[type=checkbox])')) return;
    const input = Array.from(form.querySelectorAll('fieldset:not([hidden]) input[aria-keyshortcuts]'))
      .find(input => input.getAttribute('aria-keyshortcuts') === event.key.toUpperCase());
    if (input) { event.preventDefault(); input.focus(); input.click(); }
  });
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Agent task created',
      description: 'Task: ' + answers.get('task') + ' · ' +
        'Handoff: ' + answers.get('output'),
    });
  });
  show(steps()[0], false);
}
</script>
```

### Dialog

```html
<button type="button" class="btn" data-variant="outline" onclick="document.getElementById('brief-dialog').showModal()">Open clarification</button>
<dialog class="dialog" id="brief-dialog" aria-label="Clarification">
  <div>
    <form class="questionnaire" id="questionnaire-dialog">
      <output aria-label="Question progress"></output>
      <fieldset name="step-scope">
        <legend>Which files are in scope?</legend>
        <p>Choose how broadly the agent can update the workspace.</p>
        <label>
          <input class="input" type="radio" name="scope" value="component" required />
          <span>Component only</span>
        </label>
        <label>
          <input class="input" type="radio" name="scope" value="feature" />
          <span>Complete feature directory</span>
        </label>
        <label>
          <input class="input" type="radio" name="scope" value="workspace" />
          <span>Any related workspace file</span>
        </label>
      </fieldset>
      <fieldset name="step-tests">
        <legend>How much verification is needed?</legend>
        <p>Choose the checks the agent should run before handoff.</p>
        <label>
          <input class="input" type="radio" name="tests" value="targeted" required />
          <span>Targeted tests</span>
        </label>
        <label>
          <input class="input" type="radio" name="tests" value="package" />
          <span>Package tests</span>
        </label>
        <label>
          <input class="input" type="radio" name="tests" value="full" />
          <span>Full workspace verification</span>
        </label>
      </fieldset>
      <footer>
        <button type="button" class="btn" data-variant="outline" onclick="this.closest('dialog').close()">Cancel</button>
        <button type="button" class="btn" data-variant="outline" data-previous>Previous</button>
        <button type="button" class="btn ms-auto" data-next>Next</button>
        <button type="submit" class="btn ms-auto">Send answer</button>
      </footer>
    </form>
  </div>
</dialog>
<script>
{
  const form = document.getElementById('questionnaire-dialog');
  const steps = () => Array.from(form.querySelectorAll('fieldset:not(:disabled)'));
  const previous = form.querySelector('[data-previous]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[type="submit"]');
  let current;
  // Reveal the relevant step before reporting its native validation errors.
  form.noValidate = true;
  function valid(step, report = false) {
    const invalid = step.querySelector(':invalid');
    if (invalid && report) invalid.reportValidity();
    return !invalid;
  }
  function show(step, focus = true) {
    current = step;
    const items = steps();
    const index = items.indexOf(step);
    for (const item of form.querySelectorAll('fieldset')) item.hidden = item !== step;
    previous.hidden = index === 0;
    next.hidden = index === items.length - 1;
    submit.hidden = !next.hidden;
    form.querySelector('[aria-label="Question progress"]').value = (index + 1) + " / " + items.length;
    if (focus) step.querySelector('input, textarea, select')?.focus({ preventScroll: true });
  }
  previous.onclick = () => show(steps()[steps().indexOf(current) - 1]);
  next.onclick = () => {
    if (valid(current, true)) show(steps()[steps().indexOf(current) + 1]);
  };
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing && !next.hidden) {
      event.preventDefault();
      next.click();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const step of steps()) {
      if (!valid(step)) { show(step); valid(step, true); return; }
    }
    form.closest('dialog').close();
    const answers = new FormData(form);
    document.getElementById('toaster').toast({
      category: null,
      title: 'Clarification sent',
      description: 'Scope: ' + answers.get('scope') + ' · ' +
        'Verification: ' + answers.get('tests'),
    });
  });
  show(steps()[0], false);
}
</script>
```
