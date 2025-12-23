function removeSidebar() {
  const sidebar = document.querySelector('#secondary');
  if (sidebar) sidebar.remove();
}

function removeComments() {
  const comments = document.querySelector('ytd-comments');
  if (comments) comments.remove();
}

function removeHomeFeed() {
  const feed = document.querySelector('ytd-rich-grid-renderer');
  if (feed) feed.remove();
}

// Observe dynamic changes (YouTube is SPA)
const observer = new MutationObserver(() => {
  removeSidebar();
  removeComments();
  removeHomeFeed();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
