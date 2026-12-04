/* 为正文中的已知邀请入口补充商业关系标记，保留原始正文和链接地址。 */
(() => {
  for (const link of document.querySelectorAll('.prose a[href], .friend-links a[href]')) {
    try {
      const url = new URL(link.href, document.baseURI);
      if (!['goflybit.com', 'www.goflybit.com', '99ba.net', 'www.99ba.net'].includes(url.hostname)) continue;
      if (!/[?&#](?:code|invite|invite_code)=/i.test(url.search + url.hash)) continue;
      link.relList.add('sponsored');
      if (link.target === '_blank') link.relList.add('noopener', 'noreferrer');
    } catch { /* 忽略非标准地址，不改变现有导航。 */ }
  }
})();
