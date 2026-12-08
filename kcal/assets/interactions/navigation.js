(() => {
  const storefront = 'https://blueprint.bryanjohnson.com';
  const productPath = '/products/longevity-meals-by-tovala';
  const header = document.getElementById('header-nav');
  const drawer = document.getElementById('nav-v3-drawer');
  const footer = document.querySelector('footer.footer');

  function searchUrl(query) {
    const url = new URL('/search', storefront);
    url.searchParams.set('q', query);
    return url.href;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // The storefront's navigation already contains a compact, editable product catalog.
  // Suggestions use those links and photos until a visitor submits a full store search.
  function bindSearch(search) {
    const input = search.querySelector('input[type="search"]');
    const results = search.querySelector('#predictive-search-results');
    const form = input.form;
    form.action = searchUrl('');
    const products = new Map();
    for (const template of document.querySelectorAll('template[id^="nav-v3-drill-template-"]')) {
      for (const link of template.content.querySelectorAll('.nav-v3-product-row__link')) {
        const href = link.getAttribute('href');
        const title = link.querySelector('.nav-v3-product-row__title').textContent.trim();
        products.set(new URL(href, storefront).pathname, {
          href, title, image: link.querySelector('img')?.getAttribute('src')
        });
      }
    }
    for (const link of header.querySelectorAll('.nav-dropdown a[href*="/products/"]')) {
      const path = new URL(link.getAttribute('href'), storefront).pathname;
      const title = link.textContent.trim();
      if (title && !products.has(path)) {
        products.set(path, {title, href: link.getAttribute('href')});
      }
    }
    const catalog = Array.from(products.values());
    catalog.unshift({
      title: document.querySelector('h1.product-title')?.textContent.trim() || 'Longevity Meals by Tovala',
      href: '#mainProductSection', image: document.querySelector('.image-detail')?.getAttribute('src')
    });
    const favoriteInputs = [
      ['Original Longevity Mix', 'longevity-blend-multinutrient-drink-mix-blood-orange-flavor', search.dataset.searchOriginal],
      ['Creatine', 'creatine', search.dataset.searchCreatine],
      ['Cocoa Powder', 'cocoa-powder', search.dataset.searchCocoa]
    ];
    const favorites = favoriteInputs.map(([title, handle, image]) => ({
      title, href: new URL('/products/' + handle, storefront).href, image
    }));

    function showResults() {
      const query = input.value.trim();
      const matches = query.length < 2 ? [] : catalog.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 4);
      const section = element('div', 'predictive-search-products');
      section.append(element('h3', '', matches.length ? 'Product Suggestions' : "Bryan's Favorites"));
      const list = element('ul');
      for (const item of matches.length ? matches : favorites) {
        const link = element('a', 'predictive-search-item');
        link.setAttribute('href', item.href);
        if (item.image) {
          const media = element('div', 'predictive-search-item-image');
          const photo = element('img');
          photo.alt = item.title;
          photo.src = item.image;
          media.append(photo);
          link.append(media);
        }
        const content = element('div', 'predictive-search-item-content');
        content.append(element('div', 'predictive-search-item-title', item.title));
        link.append(content);
        const row = element('li');
        row.append(link);
        list.append(row);
      }
      section.append(list);
      const items = element('div', 'predictive-search-items');
      items.append(section);
      const container = element('div', 'predictive-search-results-container');
      container.append(items);
      if (query.length >= 2) {
        const more = element('div', 'predictive-search-view-all');
        const link = element('a', '', 'View all results');
        link.href = searchUrl(query);
        more.append(link);
        container.append(more);
      }
      results.replaceChildren(container);
      results.style.display = 'block';
      input.setAttribute('aria-expanded', 'true');
      document.body.classList.add('predictive-search-active');
    }

    input.addEventListener('focus', showResults);
    input.addEventListener('input', showResults);
    return open => {
      search.classList.toggle('active', open);
      if (open) {
        input.focus();
      } else {
        input.value = '';
        input.setAttribute('aria-expanded', 'false');
        results.replaceChildren();
        results.style.display = 'none';
        document.body.classList.remove('predictive-search-active');
      }
    };
  }

  function bindHeader() {
    const triggers = [...header.querySelectorAll('.nav-desktop__trigger[aria-controls]')];
    const dropdown = header.querySelector('.nav-dropdown');
    const shade = header.querySelector('.nav-shadow');
    const search = header.querySelector('#header-search');
    const searchButton = header.querySelector('button.nav-search');
    const changeSearch = bindSearch(search);
    let activeMenu;

    function setSearch(open) {
      changeSearch(open);
      searchButton.setAttribute('aria-expanded', String(open));
    }
    function setMenu(trigger) {
      activeMenu = trigger;
      const open = Boolean(trigger);
      dropdown.classList.toggle('active', open);
      shade.classList.toggle('active', open);
      document.body.classList.toggle('nav-active', open);
      if (open) setSearch(false);
      for (const button of triggers) {
        const current = button === trigger;
        button.setAttribute('aria-expanded', String(current));
        button.closest('li').classList.toggle('active', current);
        document.getElementById(button.getAttribute('aria-controls')).classList.toggle('active', current);
      }
    }

    for (const trigger of triggers) {
      trigger.closest('li').addEventListener('mouseenter', () => setMenu(trigger));
      trigger.addEventListener('click', event => {
        setMenu(event.detail === 0 && activeMenu === trigger ? null : trigger);
      });
      trigger.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        setMenu(trigger);
        document.getElementById(trigger.getAttribute('aria-controls')).querySelector('a[href]')?.focus();
      });
    }
    header.addEventListener('mouseleave', () => setMenu(null));
    header.addEventListener('focusout', event => {
      if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(null);
    });
    shade.addEventListener('click', () => setMenu(null));
    searchButton.addEventListener('click', () => {
      setMenu(null);
      setSearch(!search.classList.contains('active'));
    });
    function closeSearch() {
      setSearch(false);
      searchButton.focus({preventScroll: true});
    }
    search.querySelector('.search-close-btn').addEventListener('click', closeSearch);
    search.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link) setSearch(false);
    });
    document.addEventListener('click', event => {
      if (header.contains(event.target)) return;
      if (activeMenu) setMenu(null);
      if (search.classList.contains('active')) setSearch(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (activeMenu) {
        const trigger = activeMenu;
        setMenu(null);
        trigger.focus();
      } else if (search.classList.contains('active')) {
        closeSearch();
      }
    });

    const avatar = header.querySelector('shopify-account [slot="signed-out-avatar"]');
    if (avatar) {
      const account = element('a', 'preview-account-link');
      account.href = storefront + '/account';
      account.setAttribute('aria-label', 'Go to account on Blueprint');
      avatar.closest('shopify-store').replaceWith(account);
      avatar.removeAttribute('slot');
      account.append(avatar);
    }
    header.querySelector('#blueprint-cart-btn')?.addEventListener('click', () => {
      location.assign(storefront + '/cart');
    });
  }

  function bindMobileMenu() {
    const hamburger = header.querySelector('.hamburger-menu');
    const shade = document.querySelector('.nav-v3-shadow');
    const content = drawer.querySelector('.nav-v3-content');
    const tabs = [...drawer.querySelectorAll('.nav-v3-toggle__btn')];
    const panels = [...drawer.querySelectorAll('.nav-v3-tiles')];
    const mobile = matchMedia('(max-width: 61.25rem)');
    let drilledTile;

    function closeCategory() {
      if (!drilledTile) return;
      const panel = drilledTile.closest('.nav-v3-tiles');
      const detail = panel.querySelector('[data-nav-v3-drilldown]');
      detail.hidden = true;
      detail.querySelector('.nav-v3-tile-drilldown__list').replaceChildren();
      panel.classList.remove('is-drilldown-open');
      drilledTile = null;
    }

    function changeDrawer(open) {
      if (!open) closeCategory();
      drawer.classList.toggle('active', open);
      shade.classList.toggle('active', open);
      for (const node of [document.documentElement, document.body]) {
        node.classList.toggle('nav-v3-active', open);
      }
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.inert = !open;
      hamburger.classList.toggle('nav-v3-open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (open) drawer.querySelector('.nav-v3-close').focus({preventScroll: true});
      else if (mobile.matches) hamburger.focus({preventScroll: true});
    }

    function setTab(tab) {
      closeCategory();
      for (const button of tabs) {
        const selected = button === tab;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
      }
      const key = tab.dataset.tab;
      content.dataset.navTab = key;
      content.querySelector('.nav-v3-toggle').dataset.activeTab = key;
      for (const panel of panels) panel.hidden = panel.dataset.tiles !== key;
    }

    const collectionByTile = {
      Bestsellers: 'bestsellers-us', Nutrition: 'nutrition', Supplements: 'supplements-us',
      Haircare: 'haircare', Skincare: 'skincare'
    };
    function openCategory(tile) {
      const panel = tile.closest('.nav-v3-tiles');
      const detail = panel.querySelector('[data-nav-v3-drilldown]');
      const template = document.getElementById(tile.dataset.templateId);
      const title = tile.dataset.tileLabel;
      drilledTile = tile;
      detail.querySelector('.nav-v3-tile-drilldown__list').replaceChildren(template.content.cloneNode(true));
      detail.querySelector('.nav-v3-tile-drilldown__title').textContent = title;
      const all = detail.querySelector('.nav-v3-tile-drilldown__shop-all');
      const collection = tile.dataset.shopAllUrl || '/collections/' + collectionByTile[title];
      all.href = new URL(collection, storefront).href;
      all.textContent = 'Shop All ' + title;
      all.hidden = false;
      all.removeAttribute('aria-hidden');
      detail.hidden = false;
      panel.classList.add('is-drilldown-open');
      detail.querySelector('.nav-v3-tile-drilldown__back').focus({preventScroll: true});
    }

    drawer.inert = true;
    function updateHeight() {
      const styles = document.documentElement.style;
      styles.setProperty('--nav-v3-viewport-height', innerHeight + 'px');
      styles.setProperty('--nav-v3-screen-height', screen.height + 'px');
    }
    updateHeight();
    window.addEventListener('resize', updateHeight);
    mobile.addEventListener('change', () => {
      if (!mobile.matches && drawer.classList.contains('active')) changeDrawer(false);
    });
    hamburger.addEventListener('click', () => changeDrawer(drawer.inert));
    shade.addEventListener('click', () => changeDrawer(false));
    drawer.querySelector('.nav-v3-close').addEventListener('click', () => changeDrawer(false));
    for (const tab of tabs) {
      tab.addEventListener('click', () => setTab(tab));
      tab.addEventListener('keydown', event => {
        const index = tabs.indexOf(tab);
        const positions = {
          Home: 0, End: tabs.length - 1, ArrowUp: index - 1, ArrowLeft: index - 1,
          ArrowRight: index + 1, ArrowDown: index + 1
        };
        if (!(event.key in positions)) return;
        event.preventDefault();
        const next = tabs[(positions[event.key] + tabs.length) % tabs.length];
        setTab(next);
        next.focus({preventScroll: true});
      });
    }
    for (const tile of drawer.querySelectorAll('.nav-v3-tile--drilldown')) {
      tile.addEventListener('click', () => openCategory(tile));
    }
    for (const back of drawer.querySelectorAll('.nav-v3-tile-drilldown__back')) {
      back.addEventListener('click', () => {
        const tile = drilledTile;
        closeCategory();
        tile?.focus({preventScroll: true});
      });
    }
    for (const trigger of drawer.querySelectorAll('.nav-v3-accordion__trigger')) {
      trigger.addEventListener('click', () => {
        const panel = document.getElementById(trigger.getAttribute('aria-controls'));
        const open = panel.hidden;
        trigger.closest('.nav-v3-accordion').classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
      });
    }
    drawer.addEventListener('click', event => {
      if (event.target.closest('a[href^="#"]')) changeDrawer(false);
    });
    document.addEventListener('keydown', event => {
      if (drawer.inert) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        changeDrawer(false);
      }
      if (event.key !== 'Tab') return;
      const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')]
        .filter(node => node.tabIndex >= 0 && node.getClientRects().length);
      const target = event.shiftKey ? focusable[0] : focusable[focusable.length - 1];
      if (document.activeElement === target) {
        event.preventDefault();
        (event.shiftKey ? focusable[focusable.length - 1] : focusable[0]).focus();
      }
    });
  }

  function bindDialCode(form) {
    const country = form.querySelector('.footer__newsletter-country');
    const list = form.querySelector('.footer__newsletter-dropdown');
    const options = [...list.querySelectorAll('[role="option"]')];
    function setOpen(open) {
      list.hidden = !open;
      country.setAttribute('aria-expanded', String(open));
      country.querySelector('.footer__newsletter-caret').style.transform = open ? 'rotate(180deg)' : '';
      if (open) (list.querySelector('.is-selected') || options[0]).focus();
    }
    country.addEventListener('click', () => setOpen(list.hidden));
    country.addEventListener('keydown', event => {
      if (!['Enter', ' ', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      setOpen(list.hidden);
    });
    for (const option of options) {
      option.addEventListener('click', () => {
        for (const item of options) {
          item.classList.toggle('is-selected', item === option);
          item.setAttribute('aria-selected', String(item === option));
        }
        country.querySelector('.footer__newsletter-flag').textContent = option.dataset.flag;
        country.querySelector('.footer__newsletter-dial').textContent = option.dataset.code;
        setOpen(false);
        form.querySelector('input[type="tel"]').focus();
      });
      option.addEventListener('keydown', event => {
        if (['Enter', ' '].includes(event.key)) {
          event.preventDefault();
          option.click();
        } else if (event.key === 'Escape') {
          event.preventDefault();
          setOpen(false);
          country.focus();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          const direction = event.key === 'ArrowDown' ? 1 : -1;
          options[(options.indexOf(option) + direction + options.length) % options.length].focus();
        }
      });
    }
    document.addEventListener('click', event => {
      if (!list.hidden && !country.contains(event.target) && !list.contains(event.target)) setOpen(false);
    });
  }

  function bindNewsletter(form) {
    const input = form.querySelector('.footer__newsletter-input');
    const wrap = form.querySelector('.footer__newsletter-input-wrap');
    const error = form.parentElement.querySelector('.footer__newsletter-error');
    const errorText = error.querySelector('.footer__newsletter-error-text');
    const phone = input.type === 'tel';
    if (phone) bindDialCode(form);
    const status = element('p', 'preview-subscription-status');
    status.hidden = true;
    status.setAttribute('role', 'status');
    form.after(status);
    form.noValidate = true;
    const clear = () => {
      error.hidden = true;
      status.hidden = true;
      input.removeAttribute('aria-invalid');
      wrap.classList.remove('footer__newsletter-input-wrap--error');
    };
    input.addEventListener('input', clear);
    form.addEventListener('submit', event => {
      event.preventDefault();
      clear();
      const value = input.value.trim();
      const valid = phone ? /^1?\d{10}$/.test(value.replace(/\D/g, '')) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        errorText.textContent = phone ? 'Enter a valid mobile number.' : 'Enter a valid email address.';
        error.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        wrap.classList.add('footer__newsletter-input-wrap--error');
        input.focus();
        return;
      }
      const link = element('a', '', 'Subscribe on Blueprint');
      link.href = storefront + productPath + '?country=US#' + form.id;
      status.replaceChildren(document.createTextNode('Preview only. '), link, document.createTextNode('.'));
      status.hidden = false;
    });
  }

  function bindFooter() {
    const currency = footer.querySelector('.footer__currency-select');
    const currencyForm = currency.closest('form');
    const update = currencyForm.querySelector('.footer__currency-apply--keyboard');
    update.hidden = false;
    const homeMarket = currency.querySelector('option[selected]').value;
    window.addEventListener('pageshow', () => { currency.value = homeMarket; });
    const changeCountry = () => {
      if (currency.value === homeMarket) return;
      const localPage = currency.selectedOptions[0]?.dataset.localPage;
      if (localPage) {
        location.assign(localPage);
        return;
      }
      const url = new URL('/', storefront);
      url.searchParams.set('country', currency.value);
      location.assign(url.href);
    };
    currency.addEventListener('change', changeCountry);
    currencyForm.addEventListener('submit', event => {
      event.preventDefault();
      changeCountry();
    });

    for (const form of footer.querySelectorAll('.footer__newsletter-form')) bindNewsletter(form);
    const google = footer.querySelector('.footer__preferred-sources-button');
    if (google) {
      google.parentElement.hidden = false;
      google.addEventListener('click', () => window.open(
        'https://www.google.com/preferences/favorites?q=blueprint.bryanjohnson.com', '_blank', 'noopener,noreferrer'
      ));
    }
    const privacy = footer.querySelector('#cpra_button');
    if (privacy) {
      privacy.style.removeProperty('display');
      privacy.addEventListener('click', () => location.assign(storefront + '/policies/privacy-policy#cpra_button'));
    }
  }

  if (header) bindHeader();
  if (header && drawer) bindMobileMenu();
  if (footer) bindFooter();
})();
