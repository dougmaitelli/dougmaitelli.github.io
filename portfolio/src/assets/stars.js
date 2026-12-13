async function showStars(label) {
  try {
    const response = await fetch(`https://api.github.com/repos/${label.dataset.repo}`);
    if (!response.ok) return;

    const { stargazers_count: count } = await response.json();
    if (!Number.isInteger(count) || count < 0) return;

    label.textContent = `★ ${count.toLocaleString()} ${count === 1 ? 'star' : 'stars'}`;
    label.hidden = false;
  } catch {
    // Leave the optional count hidden when GitHub can't be reached.
  }
}

document.querySelectorAll('[data-repo]').forEach(showStars);
