import locked from "../data/lockedEmail.json";

const decode = (value: string) =>
  Uint8Array.from(atob(value), char => char.charCodeAt(0));

// Tries one number. Returns the email if it was the right one.
async function attempt(guess: number): Promise<string | null> {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(guess)),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: decode(locked.salt),
      iterations: locked.iterations,
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  try {
    const email = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: decode(locked.iv) },
      key,
      decode(locked.data)
    );
    return new TextDecoder().decode(email);
  } catch {
    return null; // wrong guess
  }
}

class EmailGate extends HTMLElement {
  connectedCallback() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "focus-outline";
    const label = document.createElement("code");
    label.textContent = "[click to see email]";
    button.append(label);
    button.addEventListener("click", () => this.solve(button), { once: true });
    this.replaceChildren(button);
  }

  async solve(button: HTMLButtonElement) {
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    status.textContent = "Doing some math to prove you're not a spambot... ";
    const progress = document.createElement("progress");
    progress.max = locked.space;
    progress.setAttribute("aria-label", "Proof of work progress");
    button.replaceWith(status, progress);

    try {
      // Stops if the visitor leaves the page
      for (let guess = 0; guess < locked.space && this.isConnected; guess++) {
        progress.value = guess;
        const email = await attempt(guess);
        if (email) {
          const link = document.createElement("a");
          link.href = `mailto:${email}`;
          const code = document.createElement("code");
          code.textContent = email;
          link.append(code);
          this.replaceChildren(link);
          link.focus();
          return;
        }
      }
    } catch (error) {
      console.error(error);
    }
    if (this.isConnected)
      this.textContent = "Couldn't unlock it. Try reloading, or use SimpleX.";
  }
}

if (!customElements.get("email-gate"))
  customElements.define("email-gate", EmailGate);
