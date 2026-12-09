<!-- Source: https://basecoatui.com/components/message-scroller.md (Basecoat 1.4.5, MIT License) -->

# Message Scroller

Keep a conversation readable while responses stream or older messages load.

```html
<div id="conversation-demo">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h2>New Chat</h2>
      <p>How can I help you today?</p>
      <button type="button" aria-label="Reset New Chat" class="btn card-action" data-size="icon" data-variant="outline" data-reset><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="New Chat conversation" style="scroll-padding-block-start:64px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <section class="empty">
            <header>
              <figure><svg aria-hidden="true" class="lucide lucide-message-circle-dashed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.1 2.182a10 10 0 0 1 3.8 0" /> <path d="M13.9 21.818a10 10 0 0 1-3.8 0" /> <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" /> <path d="M2.182 13.9a10 10 0 0 1 0-3.8" /> <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" /> <path d="M21.818 10.1a10 10 0 0 1 0 3.8" /> <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /> <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" /> </svg></figure>
              <h3>Morning, Basecoat!</h3>
              <p>What are we working on today? Press send to start a new conversation</p>
            </header>
          </section>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-between gap-2">
      <div class="input-group">
        <p data-prompt class="mx-3 my-2 h-10 line-clamp-2">I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.</p>
        <div role="group" aria-label="Message actions" data-align="block-end">
          <div class="dropdown-menu">
            <button type="button" id="conversation-demo-menu-trigger" aria-label="Add files" aria-haspopup="menu" aria-expanded="false" aria-controls="conversation-demo-menu" class="btn" data-size="icon-sm" data-variant="outline"><svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button>
            <div data-popover aria-hidden="true" data-side="top" class="w-44">
              <div role="menu" id="conversation-demo-menu" aria-labelledby="conversation-demo-menu-trigger">
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-paperclip" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" /> </svg>Add Photos &amp; Files</button>
                <hr role="separator" />
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-image" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> </svg>Create Image</button>
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-telescope" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /> <path d="m13.56 11.747 4.332-.924" /> <path d="m16 21-3.105-6.21" /> <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /> <path d="m6.158 8.633 1.114 4.456" /> <path d="m8 21 3.105-6.21" /> <circle cx="12" cy="13" r="2" /> </svg>Deep Research</button>
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-globe" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" /> </svg>Web Search</button>
              </div>
            </div>
          </div>
          <button type="button" aria-label="Send" class="btn ms-auto" data-size="icon-sm" data-send><svg aria-hidden="true" class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg></button>
        </div>
      </div>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Demo is read only. Press send to send messages.</p>
  <template>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>That's the classic streaming scroll problem. Check the scroll position before appending each token. If the reader is at the bottom, scroll to the new end, so users always see the latest text land in place.</p>
            <p>The important part: it only auto-scrolls while the reader is already at the bottom. The moment they scroll up to read something earlier, auto-scroll backs off and their position is preserved. You get smooth streaming without fighting the user's intent.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>Mark a message with <code>data-anchor</code> on the turn that should settle near the top instead of blindly snapping to the document bottom.</p>
            <p>It also leaves a small peek of the previous exchange visible above the anchor, so context isn't lost. The reply starts in view without that disorienting jump you get from a plain overflow container.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>And if they've scrolled up to re-read an older answer? I don't want to yank them back down.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>You won't. Auto-scroll only runs when the viewport is already pinned to the bottom, so scrolling up is a deliberate opt-out — their place in the thread stays put even as new tokens keep arriving below.</p>
            <p>When there is content they haven't seen yet, the jump button appears at the bottom of the viewport. One tap jumps them back to the newest message and re-engages auto-scroll. Same pattern as Slack or iMessage: quiet when you're caught up, helpful when you're not.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Last one — does this work with assistive tech?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>The transcript uses <code>role="log"</code> and <code>aria-relevant="additions"</code> by default, so screen readers announce new messages as they stream in.</p>
            <p>The scroll button is a real <code>&lt;button&gt;</code> with an sr-only label, and it's removed from the tab order when you're already at the bottom — no ghost focus stops.</p>
          </div>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-demo');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const send = card.querySelector('[data-send]');
  function update() {
    const busy = log.getAttribute('aria-busy') === 'true';
    send.disabled = busy || cursor >= queue.length;
    reset.disabled = busy;
    card.querySelector('[data-prompt]').textContent = queue[cursor]?.querySelector('.bubble').textContent.trim() || 'No messages queued. Reset the conversation.';
  }
  send.onclick = async () => {
    if (send.disabled) return;
    const turn = queue[cursor++].cloneNode(true);
    const reply = queue[cursor++].cloneNode(true);
    const body = reply.querySelector('.bubble');
    const full = body.firstElementChild;
    const text = [...body.querySelectorAll('p')].map(p => p.textContent).join('\n\n');
    const partial = document.createElement('p');
    partial.className = 'whitespace-pre-line';
    body.replaceChildren(partial);
    log.querySelector('.empty')?.remove();
    log.setAttribute('aria-busy', 'true');
    log.append(turn, reply);
    jump(turn);
    update();
    for (const token of text.match(/\S+\s*/g) || []) {
      if (!reply.isConnected) return;
      partial.append(token);
      await new Promise(resolve => setTimeout(resolve, 25));
    }
    body.replaceChildren(full);
    updateLatest();
    log.removeAttribute('aria-busy');
    update();
  };
  reset.onclick = () => {
    restore();
    update();
  };
  update();
}
</script>
```

## Usage

Use a height-constrained scroll area and a named log. The browser handles ordinary scrolling. No Message Scroller script is required.

```html
<div class="h-96 overflow-y-auto overscroll-contain" tabindex="0" role="log" aria-label="Messages">
  <p>Hello! What can I help with?</p>
</div>
```

To follow streamed replies, check the reader’s position before appending each update. Scroll only the transcript, and only when the reader was already at the bottom.

```js
function appendToken(log, reply, text) {
  const following = log.scrollHeight - log.clientHeight - log.scrollTop <= 2;
  reply.append(text);
  if (following) log.scrollTop = log.scrollHeight;
}
```

Each example includes its own scrolling and button handlers in the Code tab.

## Examples

### Anchoring turns

```html
<div id="conversation-anchoring">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Anchoring Turns</h3>
      <p>Choose which role settles near the top edge.</p>
      <button type="button" aria-label="Reset Anchoring Turns" class="btn card-action" data-size="icon" data-variant="outline" data-reset disabled><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Anchoring Turns conversation" style="scroll-padding-block-start:64px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <section class="empty">
            <header>
              <figure><svg aria-hidden="true" class="lucide lucide-message-circle-dashed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.1 2.182a10 10 0 0 1 3.8 0" /> <path d="M13.9 21.818a10 10 0 0 1-3.8 0" /> <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" /> <path d="M2.182 13.9a10 10 0 0 1 0-3.8" /> <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" /> <path d="M21.818 10.1a10 10 0 0 1 0 3.8" /> <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /> <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" /> </svg></figure>
              <h3>No anchored messages yet</h3>
              <p>Send the first message to see the selected role anchor.</p>
            </header>
          </section>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-between gap-2">
      <fieldset aria-label="Select scroll anchor role" class="button-group"><label class="btn" data-variant="outline"><input type="radio" name="conversation-anchoring-mode" value="User" checked />User</label><label class="btn" data-variant="outline"><input type="radio" name="conversation-anchoring-mode" value="Assistant" />Assistant</label></fieldset><button type="button" aria-label="Send" class="btn" data-size="icon" data-send><svg aria-hidden="true" class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg></button>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Toggle the anchor role, then send messages to compare where turns settle.</p>
  <template>
    <article class="message" data-align="end">
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Can you show me how anchoring behaves when a new prompt starts the turn?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <p>Append the user prompt first, then append the assistant response. With User selected, the prompt settles near the top and the assistant response fills in below it.</p>
        </div>
      </div>
    </article>
    <article class="message" data-align="end">
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>What changes when assistant messages are the anchor?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <p>Now each assistant response is the item <code>MessageScroller</code> keeps in view. This is useful when the reply is the moment you want readers to land on after each turn.</p>
        </div>
      </div>
    </article>
    <article class="message" data-align="end">
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Can I switch roles and keep adding turns?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <p>Switching roles restarts the demo. Send the same messages again to compare where user and assistant turns settle.</p>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-anchoring');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const send = card.querySelector('[data-send]');
  function restart() {
    restore();
    reset.disabled = true;
    send.disabled = false;
  }
  card.addEventListener('change', restart);
  reset.onclick = restart;
  send.onclick = () => {
    const turn = queue[cursor++].cloneNode(true);
    const role = turn.dataset.align === 'end' ? 'User' : 'Assistant';
    turn.toggleAttribute('data-anchor', card.querySelector('input:checked').value === role);
    log.querySelector('.empty')?.remove();
    log.append(turn);
    if (turn.hasAttribute('data-anchor')) jump(turn);
    updateLatest();
    reset.disabled = false;
    send.disabled = cursor === queue.length;
  };
}
</script>
```

### Group chat

```html
<div id="conversation-group">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Group Chat</h3>
      <p>A group chat with several participants and an assistant. The Marker is marked as a turn.</p>
      <button type="button" aria-label="Reset Group Chat" class="btn card-action" data-size="icon" data-variant="outline" data-reset disabled><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Group Chat conversation" style="scroll-padding-block-start:64px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message" data-align="end">
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>@mary, the astrophage line keeps matching Venus energy output. Can you check my math?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <header>Mary (Agent)</header>
              <div class="bubble" data-variant="ghost">
                <p>Yes. Confirmed. The curve points to a microorganism harvesting stellar energy and breeding near carbon dioxide. If @rocky agrees, this is the clue we need.</p>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>ping @rocky</p>
              </div>
            </div>
          </article>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="flex-col gap-2 border-t">
      <button type="button" class="btn w-full" data-action data-variant="secondary">Add Rocky</button><p class="text-xs text-muted-foreground">This will create a marker and make it the anchor</p>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">When a user joins, a marker is created. An anchor on the marker marks it as the next turn</p>
  <template>
    <p class="marker" data-variant="separator" data-anchor><span>Rocky has joined the chat</span></p>
    <article class="message">
      <div>
        <header>Rocky</header>
        <div class="bubble" data-variant="tinted">
          <p>Amaze. Astrophage eats light, makes heat, goes to carbon dioxide. Rocky has fuel model. Grace is smart.</p>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-group');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const action = card.querySelector('[data-action]');
  function update() {
    reset.disabled = cursor === 0;
    action.disabled = cursor === queue.length;
    action.textContent = cursor ? 'Send Message as Rocky' : 'Add Rocky';
    card.querySelector('footer p').textContent = cursor ? "Now send Rocky’s reply into the conversation" : 'This will create a marker and make it the anchor';
  }
  action.onclick = () => {
    const row = queue[cursor++].cloneNode(true);
    log.append(row);
    if (row.hasAttribute('data-anchor')) jump(row);
    updateLatest();
    update();
  };
  reset.onclick = () => { restore(); update(); };
}
</script>
```

### Keeping context visible

```html
<div id="conversation-context">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Keeping Context Visible</h3>
      <p>New turns keep part of the previous reply in view.</p>
      <button type="button" aria-label="Reset Keeping Context Visible" class="btn card-action" data-size="icon" data-variant="outline" data-reset><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Keeping Context Visible conversation" style="scroll-padding-block-start:88px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>That's the classic streaming scroll problem. Check the scroll position before appending each token. If the reader is at the bottom, scroll to the new end, so users always see the latest text land in place.</p>
                  <p>The important part: it only auto-scrolls while the reader is already at the bottom. The moment they scroll up to read something earlier, auto-scroll backs off and their position is preserved. You get smooth streaming without fighting the user's intent.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-between gap-2">
      <div class="input-group">
        <p data-prompt class="mx-3 my-2 h-10 line-clamp-2">Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.</p>
        <div role="group" aria-label="Message actions" data-align="block-end">
          <div class="dropdown-menu">
            <button type="button" id="conversation-context-menu-trigger" aria-label="Add files" aria-haspopup="menu" aria-expanded="false" aria-controls="conversation-context-menu" class="btn" data-size="icon-sm" data-variant="outline"><svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button>
            <div data-popover aria-hidden="true" data-side="top" class="w-44">
              <div role="menu" id="conversation-context-menu" aria-labelledby="conversation-context-menu-trigger">
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-paperclip" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" /> </svg>Add Photos &amp; Files</button>
                <hr role="separator" />
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-image" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> </svg>Create Image</button>
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-telescope" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /> <path d="m13.56 11.747 4.332-.924" /> <path d="m16 21-3.105-6.21" /> <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /> <path d="m6.158 8.633 1.114 4.456" /> <path d="m8 21 3.105-6.21" /> <circle cx="12" cy="13" r="2" /> </svg>Deep Research</button>
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-globe" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" /> </svg>Web Search</button>
              </div>
            </div>
          </div>
          <output for="conversation-context-peek" class="text-xs tabular-nums">64px</output>
          <input id="conversation-context-peek" class="input w-20 min-w-0" type="range" min="64" max="128" value="64" aria-label="Previous context peek" />
          <button type="button" aria-label="Send" class="btn ms-auto" data-size="icon-sm" data-send><svg aria-hidden="true" class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg></button>
        </div>
      </div>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Adjust the slider and send. Observe the previous message peek</p>
  <template>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>Mark a message with <code>data-anchor</code> on the turn that should settle near the top instead of blindly snapping to the document bottom.</p>
            <p>It also leaves a small peek of the previous exchange visible above the anchor, so context isn't lost. The reply starts in view without that disorienting jump you get from a plain overflow container.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>And if they've scrolled up to re-read an older answer? I don't want to yank them back down.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>You won't. Auto-scroll only runs when the viewport is already pinned to the bottom, so scrolling up is a deliberate opt-out — their place in the thread stays put even as new tokens keep arriving below.</p>
            <p>When there is content they haven't seen yet, the jump button appears at the bottom of the viewport. One tap jumps them back to the newest message and re-engages auto-scroll. Same pattern as Slack or iMessage: quiet when you're caught up, helpful when you're not.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Last one — does this work with assistive tech?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>The transcript uses <code>role="log"</code> and <code>aria-relevant="additions"</code> by default, so screen readers announce new messages as they stream in.</p>
            <p>The scroll button is a real <code>&lt;button&gt;</code> with an sr-only label, and it's removed from the tab order when you're already at the bottom — no ghost focus stops.</p>
          </div>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-context');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const send = card.querySelector('[data-send]');
  const slider = card.querySelector('[type="range"]');
  function updatePeek() {
    viewport.style.scrollPaddingBlockStart = (24 + Number(slider.value)) + 'px';
    card.querySelector('output').value = slider.value + 'px';
  }
  slider.addEventListener('input', updatePeek);
  function update() {
    const busy = log.getAttribute('aria-busy') === 'true';
    send.disabled = busy || cursor >= queue.length;
    reset.disabled = busy;
    slider.disabled = busy;
    card.querySelector('[data-prompt]').textContent = queue[cursor]?.querySelector('.bubble').textContent.trim() || 'No messages queued. Reset the conversation.';
  }
  send.onclick = async () => {
    if (send.disabled) return;
    const turn = queue[cursor++].cloneNode(true);
    const reply = queue[cursor++].cloneNode(true);
    const body = reply.querySelector('.bubble');
    const full = body.firstElementChild;
    const text = [...body.querySelectorAll('p')].map(p => p.textContent).join('\n\n');
    const partial = document.createElement('p');
    partial.className = 'whitespace-pre-line';
    body.replaceChildren(partial);
    log.querySelector('.empty')?.remove();
    log.setAttribute('aria-busy', 'true');
    log.append(turn, reply);
    jump(turn);
    update();
    for (const token of text.match(/\S+\s*/g) || []) {
      if (!reply.isConnected) return;
      partial.append(token);
      await new Promise(resolve => setTimeout(resolve, 25));
    }
    body.replaceChildren(full);
    updateLatest();
    log.removeAttribute('aria-busy');
    update();
  };
  reset.onclick = () => {
    restore();
    slider.value = 64; updatePeek();
    update();
  };
  update();
}
</script>
```

### Following the live edge

```html
<div id="conversation-streaming">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Streaming Messages</h3>
      <p>Auto-scroll follows the live edge of the conversation.</p>
      <button type="button" aria-label="Reset Streaming Messages" class="btn card-action" data-size="icon" data-variant="outline" data-reset disabled><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Streaming Messages conversation" style="scroll-padding-block-start:64px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <section class="empty">
            <header>
              <figure><svg aria-hidden="true" class="lucide lucide-message-circle-dashed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.1 2.182a10 10 0 0 1 3.8 0" /> <path d="M13.9 21.818a10 10 0 0 1-3.8 0" /> <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" /> <path d="M2.182 13.9a10 10 0 0 1 0-3.8" /> <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" /> <path d="M21.818 10.1a10 10 0 0 1 0 3.8" /> <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /> <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" /> </svg></figure>
              <h3>Ready to Stream</h3>
              <p>Press send to stream a scripted launch summary.</p>
            </header>
          </section>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-between gap-2">
      <div class="input-group">
        <p data-prompt class="mx-3 my-2 h-10 line-clamp-2">I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.</p>
        <div role="group" aria-label="Message actions" data-align="block-end">
          <div class="dropdown-menu">
            <button type="button" id="conversation-streaming-menu-trigger" aria-label="Add files" aria-haspopup="menu" aria-expanded="false" aria-controls="conversation-streaming-menu" class="btn" data-size="icon-sm" data-variant="outline"><svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg></button>
            <div data-popover aria-hidden="true" data-side="top" class="w-44">
              <div role="menu" id="conversation-streaming-menu" aria-labelledby="conversation-streaming-menu-trigger">
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-paperclip" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" /> </svg>Add Photos &amp; Files</button>
                <hr role="separator" />
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-image" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> </svg>Create Image</button>
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-telescope" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /> <path d="m13.56 11.747 4.332-.924" /> <path d="m16 21-3.105-6.21" /> <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /> <path d="m6.158 8.633 1.114 4.456" /> <path d="m8 21 3.105-6.21" /> <circle cx="12" cy="13" r="2" /> </svg>Deep Research</button>
                <button type="button" role="menuitem"><svg aria-hidden="true" class="lucide lucide-globe" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" /> </svg>Web Search</button>
              </div>
            </div>
          </div>
          <button type="button" aria-label="Send" class="btn ms-auto" data-size="icon-sm" data-send><svg aria-hidden="true" class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg></button>
        </div>
      </div>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Scroll up during a reply to pause following. Jump to the latest message to resume.</p>
  <template>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>That's the classic streaming scroll problem. Check the scroll position before appending each token. If the reader is at the bottom, scroll to the new end, so users always see the latest text land in place.</p>
            <p>The important part: it only auto-scrolls while the reader is already at the bottom. The moment they scroll up to read something earlier, auto-scroll backs off and their position is preserved. You get smooth streaming without fighting the user's intent.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>Mark a message with <code>data-anchor</code> on the turn that should settle near the top instead of blindly snapping to the document bottom.</p>
            <p>It also leaves a small peek of the previous exchange visible above the anchor, so context isn't lost. The reply starts in view without that disorienting jump you get from a plain overflow container.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>And if they've scrolled up to re-read an older answer? I don't want to yank them back down.</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>You won't. Auto-scroll only runs when the viewport is already pinned to the bottom, so scrolling up is a deliberate opt-out — their place in the thread stays put even as new tokens keep arriving below.</p>
            <p>When there is content they haven't seen yet, the jump button appears at the bottom of the viewport. One tap jumps them back to the newest message and re-engages auto-scroll. Same pattern as Slack or iMessage: quiet when you're caught up, helpful when you're not.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Last one — does this work with assistive tech?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>The transcript uses <code>role="log"</code> and <code>aria-relevant="additions"</code> by default, so screen readers announce new messages as they stream in.</p>
            <p>The scroll button is a real <code>&lt;button&gt;</code> with an sr-only label, and it's removed from the tab order when you're already at the bottom — no ghost focus stops.</p>
          </div>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-streaming');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const send = card.querySelector('[data-send]');
  function update() {
    const busy = log.getAttribute('aria-busy') === 'true';
    send.disabled = busy || cursor >= queue.length;
    reset.disabled = busy || cursor === 0;
    card.querySelector('[data-prompt]').textContent = queue[cursor]?.querySelector('.bubble').textContent.trim() || 'No messages queued. Reset the conversation.';
  }
  send.onclick = async () => {
    if (send.disabled) return;
    const turn = queue[cursor++].cloneNode(true);
    const reply = queue[cursor++].cloneNode(true);
    const body = reply.querySelector('.bubble');
    const full = body.firstElementChild;
    const text = [...body.querySelectorAll('p')].map(p => p.textContent).join('\n\n');
    const partial = document.createElement('p');
    partial.className = 'whitespace-pre-line';
    body.replaceChildren(partial);
    log.querySelector('.empty')?.remove();
    log.setAttribute('aria-busy', 'true');
    const follow = atEnd();
    log.append(turn, reply);
    if (follow) end();
    update();
    for (const token of text.match(/\S+\s*/g) || []) {
      if (!reply.isConnected) return;
      const follow = atEnd();
      partial.append(token);
      if (follow) end();
      await new Promise(resolve => setTimeout(resolve, 25));
    }
    const finishAtEnd = atEnd();
    body.replaceChildren(full);
    if (finishAtEnd) end();
    updateLatest();
    log.removeAttribute('aria-busy');
    update();
  };
  reset.onclick = () => {
    restore();
    update();
  };
  update();
}
</script>
```

### Opening saved threads

```html
<div id="conversation-opening">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Opening Position</h3>
      <p>Choose where a saved transcript opens.</p>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Opening Position conversation" style="scroll-padding-block-start:64px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>This is the first message the user sent in the conversation.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <p>Workspace creation rose 8%, but first invite completion only rose 2%.</p>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>This is the last message the user sent in the conversation.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Start with the invite step. Teams are creating workspaces but waiting to add collaborators.</p>
                  <p>Recommended follow-up:</p>
                  <p class="whitespace-pre-line">1. Compare invite drop-off by account size.
                  2. Check whether users who skip invites still return within 24 hours.
                  3. Review the empty-state copy on the first project screen.
                  4. Segment activation by template, since template users may not need invites right away.</p>
                  <p>If that pattern holds, the next experiment should make collaboration useful earlier instead of prompting for invites harder.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-center border-t">
      <fieldset aria-label="Opening position" class="button-group"><label class="btn" data-variant="outline"><input type="radio" name="conversation-opening-mode" value="start" />start</label><label class="btn" data-variant="outline"><input type="radio" name="conversation-opening-mode" value="end" />end</label><label class="btn" data-variant="outline"><input type="radio" name="conversation-opening-mode" value="last-anchor" checked />last-anchor</label></fieldset>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Toggle the opening position to see where the transcript starts when you open the thread</p>
</div>
<script>
{
  const card = document.getElementById('conversation-opening');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { jump([...log.querySelectorAll('[data-anchor]')].pop()); });
  card.addEventListener('change', event => {
    if (event.target.value === 'end') end();
    else if (event.target.value === 'start') {
      log.style.minHeight = '';
      viewport.scrollTop = 0;
      updateLatest();
    } else jump([...log.querySelectorAll('[data-anchor]')].pop());
  });
}
</script>
```

### Loading earlier messages

```html
<div id="conversation-history">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Load History</h3>
      <p>Prepended messages keep your place.</p>
      <button type="button" aria-label="Reset Load History" class="btn card-action" data-size="icon" data-variant="outline" data-reset disabled><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Load History conversation">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Only the export queue worker changed. The deploy moved large CSV jobs onto the shared retry policy, which made each failed attempt hold a worker slot longer than before.</p>
                  <p>The app deploy did not include checkout, pricing, or billing API changes.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end">
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Do we need to roll back?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Not yet. Queue depth is recovering after we reduced retry concurrency, and the oldest pending job is now under five minutes old.</p>
                  <p>Keep rollback ready if the queue starts climbing again, but the current trend points toward recovery.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end">
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Keep watching for customer-visible issues.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>I will watch the queue and support tags for another 15 minutes. I am tracking export failures, delayed download requests, and any support thread that mentions missing reports.</p>
                  <p>If those stay quiet through the next batch window, we can close this as an internal degradation.</p>
                </div>
              </div>
            </div>
          </article>
          <p class="marker" data-variant="separator"><span>End of Conversation</span></p>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="flex-col gap-2 border-t">
      <button type="button" class="btn w-full" data-action data-variant="secondary">Load History</button><p class="text-xs text-muted-foreground">Restore earlier messages while keeping your place.</p>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Click Load History to load the entire conversation</p>
  <template>
    <article class="message" data-align="end">
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Can you summarize the incident channel?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>The first alert was a delayed export job. It started backing up around 09:42 UTC and triggered the warning once the retry queue crossed the threshold.</p>
            <p>No customer-facing checkout paths were affected, but exports for larger workspaces were running about 12 minutes behind.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end">
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Was checkout affected?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>No checkout errors were reported. Payment authorization, order creation, and confirmation emails stayed inside their normal latency bands.</p>
            <p>The only elevated metric was export queue depth, which maps to analytics downloads instead of checkout.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end">
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>What changed in the last deploy?</p>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-history');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const action = card.querySelector('[data-action]');
  function update() {
    reset.disabled = cursor === 0;
    action.disabled = cursor === queue.length;
    action.textContent = cursor ? 'History Loaded' : 'Load History';
  }
  action.onclick = () => {
    const height = viewport.scrollHeight;
    log.prepend(...queue.map(message => message.cloneNode(true)));
    viewport.scrollTop += viewport.scrollHeight - height;
    updateLatest();
    cursor = queue.length;
    update();
  };
  reset.onclick = () => { restore(); update(); };
}
</script>
```

### Animating new messages

```html
<div id="conversation-animation">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Animation</h3>
      <p>Choose how user messages are animated when they are added to the conversation.</p>
      <button type="button" aria-label="Reset Animation" class="btn card-action" data-size="icon" data-variant="outline" data-reset disabled><svg aria-hidden="true" class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg></button>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Animation conversation" style="scroll-padding-block-start:64px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <section class="empty">
            <header>
              <figure><svg aria-hidden="true" class="lucide lucide-message-circle-dashed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.1 2.182a10 10 0 0 1 3.8 0" /> <path d="M13.9 21.818a10 10 0 0 1-3.8 0" /> <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" /> <path d="M2.182 13.9a10 10 0 0 1 0-3.8" /> <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" /> <path d="M21.818 10.1a10 10 0 0 1 0 3.8" /> <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /> <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" /> </svg></figure>
              <h3>No Messages Yet</h3>
              <p>Click the button below to send the first message.</p>
            </header>
          </section>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-between gap-2">
      <select class="select w-auto" aria-label="Animation preset"><option>Fade</option><option>Slide Up</option><option>Slide Side</option><option>Pop</option><option>Spring Bounce</option><option>Blur Fade</option><option>Scale Fade</option></select><button type="button" aria-label="Send" class="btn" data-size="icon" data-send><svg aria-hidden="true" class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg></button>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Select an animation then click send to see it in action.</p>
  <template>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Can user messages pop in like iMessage without breaking anchoring?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>Yes. Animate the user row with transform and opacity, and let the assistant response stream normally below it.</p>
            <p>That keeps the row measurement predictable while still giving the newly sent bubble a more tactile entrance.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>What makes the animation feel more like iMessage?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>Use a quick spring from the trailing edge: a little scale, a small upward move, and no layout animation.</p>
            <p>The bubble feels tactile, but the measured row stays predictable, so anchoring and auto-scroll do not have to fight a changing layout.</p>
          </div>
        </div>
      </div>
    </article>
    <article class="message" data-align="end" data-anchor>
      <div>
        <span class="sr-only">You:</span>
        <div class="bubble" data-variant="muted">
          <p>Can I switch between presets while testing the same thread?</p>
        </div>
      </div>
    </article>
    <article class="message">
      <div>
        <span class="sr-only">Assistant:</span>
        <div class="bubble" data-variant="ghost">
          <div class="space-y-3">
            <p>Yes. Keep the conversation in place while you change the preset, then send the next message to compare the new entrance against the same context.</p>
            <p>That makes it easier to judge the difference between a subtle fade, a snappy pop, and a more dramatic 3D tilt without rebuilding the scenario each time.</p>
          </div>
        </div>
      </div>
    </article>
  </template>
</div>
<script>
{
  const card = document.getElementById('conversation-animation');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  const queue = [...card.querySelector('template').content.children];
  const initial = [...log.children].map(node => node.cloneNode(true));
  const reset = card.querySelector('[data-reset]');
  let cursor = 0;
  function restore() {
    log.replaceChildren(...initial.map(node => node.cloneNode(true)));
    cursor = 0;
    requestAnimationFrame(() => { if (cursor === 0) end(); });
  }
  const send = card.querySelector('[data-send]');
  function animate(turn) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = [
      {}, { transform: 'translateY(10px)' }, { transform: 'translateX(18px)' },
      { transform: 'scale(.94)' }, { transform: 'translateY(12px) scale(.96)' },
      { filter: 'blur(4px)', transform: 'translateY(6px)' }, { transform: 'scale(.98)' }
    ][card.querySelector('select').selectedIndex];
    const spring = card.querySelector('select').value === 'Spring Bounce';
    turn.querySelector('.bubble').animate([{ opacity: 0, ...start }, { opacity: 1, transform: 'none', filter: 'none' }], {
      duration: spring ? 420 : 220, easing: spring ? 'cubic-bezier(.2,1.6,.4,1)' : 'ease-out'
    });
  }
  function update() {
    const busy = log.getAttribute('aria-busy') === 'true';
    send.disabled = busy || cursor >= queue.length;
    reset.disabled = busy || cursor === 0;
  }
  send.onclick = async () => {
    if (send.disabled) return;
    const turn = queue[cursor++].cloneNode(true);
    const reply = queue[cursor++].cloneNode(true);
    const body = reply.querySelector('.bubble');
    const full = body.firstElementChild;
    const text = [...body.querySelectorAll('p')].map(p => p.textContent).join('\n\n');
    const partial = document.createElement('p');
    partial.className = 'whitespace-pre-line';
    body.replaceChildren(partial);
    log.querySelector('.empty')?.remove();
    log.setAttribute('aria-busy', 'true');
    log.append(turn, reply);
    jump(turn);
    animate(turn);
    update();
    for (const token of text.match(/\S+\s*/g) || []) {
      if (!reply.isConnected) return;
      partial.append(token);
      await new Promise(resolve => setTimeout(resolve, 25));
    }
    body.replaceChildren(full);
    updateLatest();
    log.removeAttribute('aria-busy');
    update();
  };
  reset.onclick = () => {
    restore();
    update();
  };
  update();
}
</script>
```

### Jumping to messages

```html
<div id="conversation-commands">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Commands</h3>
      <p>Drive the transcript from outside.</p>
      <div class="dropdown-menu card-action">
        <button type="button" id="conversation-commands-menu-trigger" aria-label="Jump to a message" aria-haspopup="menu" aria-expanded="false" aria-controls="conversation-commands-menu" class="btn" data-variant="secondary">Jump to...</button>
        <div data-popover aria-hidden="true" data-align="end" class="w-64">
          <div role="menu" id="conversation-commands-menu" aria-labelledby="conversation-commands-menu-trigger">
            <div data-group-label>Conversations</div>
            <button type="button" role="menuitem" data-jump="0"><span class="truncate">We're seeing activation dip after workspace creation. Can you help me find the likely step?</span></button>
            <button type="button" role="menuitem" data-jump="2"><span class="truncate">What should I compare before we change the onboarding flow?</span></button>
            <button type="button" role="menuitem" data-jump="4"><span class="truncate">Can you turn that into an experiment?</span></button>
            <button type="button" role="menuitem" data-jump="6"><span class="truncate">What's the risk if we delay the invite prompt?</span></button>
          </div>
        </div>
      </div>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Commands conversation">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message" data-message="0" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>We're seeing activation dip after workspace creation. Can you help me find the likely step?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>The sharpest drop is between creating the workspace and inviting the first teammate.</p>
                  <p>Workspace creation is still healthy, but the invite step is where users pause. That suggests the product is asking for collaboration before the user has enough confidence in the workspace.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-message="2" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>What should I compare before we change the onboarding flow?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Compare three cohorts:</p>
                  <p class="whitespace-pre-line">1. Users who choose a template before inviting teammates.
                  2. Users who start from a blank workspace.
                  3. Users who skip invites and return within 24 hours.</p>
                  <p>If template users invite faster, the fix is probably better first-run guidance rather than a louder invite prompt.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-message="4" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Can you turn that into an experiment?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Yes. Create a variant that shows a short checklist after workspace creation:</p>
                  <p class="whitespace-pre-line">- Pick a template.
                  - Add one project detail.
                  - Invite a teammate when the workspace has context.</p>
                  <p>Measure first invite completion, 24-hour return rate, and whether teams create a second project.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-message="6" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>What's the risk if we delay the invite prompt?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>The main risk is reducing team creation for accounts that already know who they want to invite.</p>
                  <p>To protect that path, keep the invite action visible in the header and only change the primary empty-state guidance. That gives confident teams a direct route without forcing uncertain users through the invite step too early.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Use the controls to jump to any message in the conversation.</p>
</div>
<script>
{
  const card = document.getElementById('conversation-commands');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  card.addEventListener('click', event => {
    const item = event.target.closest('[data-jump]');
    if (!item) return;
    jump(log.querySelector('[data-message="' + item.dataset.jump + '"]'));
  });
}
</script>
```

### Tracking the reader’s position

```html
<div id="conversation-visibility" class="relative">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Transcript Outline</h3>
      <p>Track the current anchored turn.</p>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Transcript Outline conversation" style="scroll-padding-block-start:12px">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message" data-message="0" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review the incident handoff and tell me what to read first.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <p>Start with the summary and the impact section. The regression affected the upload queue, but the recovery path completed for every queued job.</p>
              </div>
            </div>
          </article>
          <article class="message" data-message="2" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>What was the customer impact?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Impact was limited to delayed processing.</p>
                  <p>No records were dropped, and the reconciliation worker confirmed each retry batch. Support saw confusion from two customers, but there were no checkout or billing errors.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-message="4" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>What actions are open?</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Keep the retry window enabled until the next deploy, then add a queue-depth alert as the long-term fix.</p>
                  <p>The alert should fire on sustained queue growth, not a single short spike.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-message="6" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Give me the follow-up checklist.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>After that, compare the queue recovery graph with the deploy timeline so the handoff shows exactly when processing returned to baseline. That makes it easier for support and engineering to answer the same customer questions without re-reading the whole incident thread.</p>
                  <p>I would also add a short owner note beside each follow-up item. The checklist is small, but ownership keeps the retry-window decision, alert tuning, and support macro from drifting into separate follow-up conversations.</p>
                  <p>Keep the retry window enabled until the next deploy, then add a queue-depth alert as the long-term fix.</p>
                  <p>The alert should fire on sustained queue growth, not a single short spike.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
  </section>
  <div class="popover absolute end-1 top-1/2 z-10 -translate-y-1/2 sm:start-full sm:end-auto">
    <button type="button" class="btn flex-col gap-1" data-variant="ghost" data-size="icon" aria-label="Open transcript outline" aria-expanded="false" aria-controls="conversation-visibility-outline">
      <span data-line="0" class="h-0.5 w-4 rounded-full bg-muted-foreground/40 data-current:bg-foreground"></span>
      <span data-line="1" class="h-0.5 w-4 rounded-full bg-muted-foreground/40 data-current:bg-foreground"></span>
      <span data-line="2" class="h-0.5 w-4 rounded-full bg-muted-foreground/40 data-current:bg-foreground"></span>
      <span data-line="3" class="h-0.5 w-4 rounded-full bg-muted-foreground/40 data-current:bg-foreground"></span>
    </button>
    <div data-popover id="conversation-visibility-outline" aria-hidden="true" data-side="inline-start" data-align="center" class="flex w-64 flex-col gap-1 p-1 aria-[hidden=false]:transition-opacity">
      <button type="button" class="btn justify-start aria-[current=location]:bg-accent" data-size="sm" data-variant="ghost" data-jump="0"><span class="truncate">Review the incident handoff and tell me what to read first.</span></button>
      <button type="button" class="btn justify-start aria-[current=location]:bg-accent" data-size="sm" data-variant="ghost" data-jump="2"><span class="truncate">What was the customer impact?</span></button>
      <button type="button" class="btn justify-start aria-[current=location]:bg-accent" data-size="sm" data-variant="ghost" data-jump="4"><span class="truncate">What actions are open?</span></button>
      <button type="button" class="btn justify-start aria-[current=location]:bg-accent" data-size="sm" data-variant="ghost" data-jump="6"><span class="truncate">Give me the follow-up checklist.</span></button>
    </div>
  </div>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Open the outline to jump between anchored turns as you read.</p>
</div>
<script>
{
  const card = document.getElementById('conversation-visibility');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  function jump(item) {
    const offset = parseFloat(getComputedStyle(viewport).scrollPaddingBlockStart) || 0;
    const top = item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - offset;
    log.style.minHeight = Math.max(0, top + viewport.clientHeight) + 'px';
    viewport.scrollTop = top;
    updateLatest();
  }
  requestAnimationFrame(() => { end(); });
  card.addEventListener('click', event => {
    const item = event.target.closest('[data-jump]');
    if (!item) return;
    card.querySelector('.popover > button').click();
    jump(log.querySelector('[data-message="' + item.dataset.jump + '"]'));
  });
  const turns = [...log.querySelectorAll('[data-anchor]')];
  function update() {
    const top = viewport.getBoundingClientRect().top;
    const current = turns.findLast(turn => turn.getBoundingClientRect().top <= top + 16) || turns[0];
    turns.forEach((turn, i) => {
      card.querySelector('[data-line="' + i + '"]').toggleAttribute('data-current', turn === current);
      const link = card.querySelector('[data-jump="' + turn.dataset.message + '"]');
      if (turn === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  viewport.addEventListener('scroll', update);
  update();
}
</script>
```

### Reading scroll state

```html
<div id="conversation-status">
  <section class="card h-140 gap-0 overflow-visible">
    <header class="border-b">
      <h3>Scroll Status</h3>
      <p>Where the reader can go scroll to based on current scroll position.</p>
    </header>
    <div class="relative min-h-0 min-w-0 flex-1 px-0">
      <section class="h-full overflow-y-auto overscroll-contain [overflow-anchor:none] [scrollbar-gutter:stable] [scrollbar-width:thin]" tabindex="0" aria-label="Scroll Status conversation">
        <div role="log" aria-label="Messages" aria-relevant="additions" class="flex min-h-full flex-col gap-6 p-4 [&>*]:min-w-0 [&>*]:shrink-0">
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review scroll checkpoint 1.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Checkpoint 2 is synced. The footer updates as the viewport moves.</p>
                  <p>At the first message, you can only scroll down. Move into the middle of the transcript to scroll in both directions.</p>
                  <p>At the latest message, you can only scroll up.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review scroll checkpoint 3.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Checkpoint 4 is synced. The footer updates as the viewport moves.</p>
                  <p>At the first message, you can only scroll down. Move into the middle of the transcript to scroll in both directions.</p>
                  <p>At the latest message, you can only scroll up.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review scroll checkpoint 5.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Checkpoint 6 is synced. The footer updates as the viewport moves.</p>
                  <p>At the first message, you can only scroll down. Move into the middle of the transcript to scroll in both directions.</p>
                  <p>At the latest message, you can only scroll up.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review scroll checkpoint 7.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Checkpoint 8 is synced. The footer updates as the viewport moves.</p>
                  <p>At the first message, you can only scroll down. Move into the middle of the transcript to scroll in both directions.</p>
                  <p>At the latest message, you can only scroll up.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review scroll checkpoint 9.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Checkpoint 10 is synced. The footer updates as the viewport moves.</p>
                  <p>At the first message, you can only scroll down. Move into the middle of the transcript to scroll in both directions.</p>
                  <p>At the latest message, you can only scroll up.</p>
                </div>
              </div>
            </div>
          </article>
          <article class="message" data-align="end" data-anchor>
            <div>
              <span class="sr-only">You:</span>
              <div class="bubble" data-variant="muted">
                <p>Review scroll checkpoint 11.</p>
              </div>
            </div>
          </article>
          <article class="message">
            <div>
              <span class="sr-only">Assistant:</span>
              <div class="bubble" data-variant="ghost">
                <div class="space-y-3">
                  <p>Checkpoint 12 is synced. The footer updates as the viewport moves.</p>
                  <p>At the first message, you can only scroll down. Move into the middle of the transcript to scroll in both directions.</p>
                  <p>At the latest message, you can only scroll up.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <button type="button" aria-label="Scroll to latest message" class="btn absolute start-1/2 bottom-4 -translate-x-1/2 rtl:translate-x-1/2 hidden:hidden" data-size="icon-sm" data-variant="secondary" hidden><svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg></button>
    </div>
    <footer class="justify-center border-t">
      <output class="text-center text-sm text-muted-foreground">At the top. Scroll down.</output>
    </footer>
  </section>
  <p class="mt-4 text-center text-xs text-balance text-muted-foreground">Scroll the transcript to see the footer update.</p>
</div>
<script>
{
  const card = document.getElementById('conversation-status');
  const log = card.querySelector('[role="log"]');
  const viewport = log.parentElement;
  const latest = viewport.nextElementSibling;
  const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 2;
  function updateLatest() { latest.hidden = atEnd(); }
  function end() {
    log.style.minHeight = '';
    viewport.scrollTop = viewport.scrollHeight;
    updateLatest();
  }
  latest.onclick = end;
  viewport.addEventListener('scroll', updateLatest);
  requestAnimationFrame(() => { updateLatest(); });
  const output = card.querySelector('output');
  function update() {
    const up = viewport.scrollTop > 2;
    const down = viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop > 2;
    if (up && down) output.value = 'You can scroll both ways.';
    else if (down) output.value = 'At the top. Scroll down.';
    else if (up) output.value = 'At the bottom. Scroll up.';
    else output.value = 'All messages fit in the viewport.';
  }
  viewport.addEventListener('scroll', update);
  new ResizeObserver(update).observe(viewport);
  update();
}
</script>
```
