/**
 * Client half of dsh-ui-codex-style.
 * Replaces the stock sidebar with a Codex-style layout: a 52px icon-only rail for global
 * entries (panels, More, footer actions, settings/avatar) plus a workspace column that
 * opens with a labeled New Session row and hosts the `sidebar.workspaces` browser. The
 * host `ui-sidebar` plugin is disabled by the bundle patch, so this module re-declares
 * the same slot tree; every other plugin keeps registering into the same child keys.
 */
window.__ModuleLoader__.load({
  id: 'dsh-ui-codex-style',
  factory(require) {
    const React = require('react');
    const { useEffect, useLayoutEffect, useMemo, useRef, useState } = React;
    const h = React.createElement;
    const { createPortal } = require('react-dom');

    const NS = 'sidebar';
    const FIXED_PANEL_ID = 'plugins';
    const FISH_LOGO_VIEWBOX = { width: 23.16, height: 17.04 };
    const FISH_LOGO_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z';

    function cx(...parts) {
      return parts.filter(Boolean).join(' ');
    }

    function createSnapshotStore(initial) {
      let snapshot = initial;
      const listeners = new Set();
      return {
        getSnapshot: () => snapshot,
        set(next) {
          snapshot = next;
          for (const listener of [...listeners]) listener();
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }

    function createPanelPins() {
      const store = createSnapshotStore({ unpinned: [] });
      return {
        unpinned: {
          getSnapshot: () => store.getSnapshot().unpinned,
          subscribe: store.subscribe,
        },
        setPinned(id, pinned) {
          const current = store.getSnapshot().unpinned;
          if (id === FIXED_PANEL_ID || pinned !== current.includes(id)) return;
          store.set({ unpinned: pinned ? current.filter(entry => entry !== id) : [...current, id] });
        },
      };
    }

    function resolveSlotLabel(label) {
      return typeof label === 'function' ? label() : label;
    }

    function officialEntry(id) {
      if (id === 'plugins') return 'plugin';
      return id === 'schedules' ? 'cron' : undefined;
    }

    function isDarwin() {
      return document.documentElement.getAttribute('data-platform') === 'darwin';
    }

    function isWindowsTitlebar() {
      return document.documentElement.hasAttribute('data-windows-titlebar');
    }

    function isDesktop() {
      return document.documentElement.hasAttribute('data-platform');
    }

    function Icon({ glyph, weight = 'regular', size = 16, className }) {
      return h('svg', { width: size, height: size, 'data-icon': '', 'aria-hidden': 'true', className },
        h('use', { href: `#dsw-icon-${glyph}-${weight}` }));
    }

    function FishLogo({ size = 24 }) {
      return h('svg', {
        viewBox: `0 0 ${FISH_LOGO_VIEWBOX.width} ${FISH_LOGO_VIEWBOX.height}`,
        width: size,
        height: Math.round((size * FISH_LOGO_VIEWBOX.height / FISH_LOGO_VIEWBOX.width) * 100) / 100,
        'aria-hidden': 'true',
        fill: 'currentColor',
      }, h('path', { d: FISH_LOGO_PATH }));
    }

    const GESTURE_GAP_MS = 100;

    function verticalWheelPixels(event, page) {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return undefined;
      if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * 16;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * page;
      return event.deltaY;
    }

    function scrollClamped(element, delta) {
      const before = element.scrollTop;
      element.scrollTop = before + delta;
      return element.scrollTop - before;
    }

    function atEnd(viewport) {
      return viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop < 1;
    }

    function createScrollHandoff() {
      let scroller = null;
      let releaseViewport;
      let lastSplit = Number.NEGATIVE_INFINITY;
      const handle = (viewport, event) => {
        if (scroller === null || event.defaultPrevented) return;
        const delta = verticalWheelPixels(event, viewport.clientHeight);
        if (delta === undefined || delta === 0) return;
        const continuing = event.cancelable && event.timeStamp - lastSplit < GESTURE_GAP_MS;
        if (!continuing) {
          const native = atEnd(viewport) && scroller.contains(event.target);
          if (native && (delta > 0 || scroller.scrollTop + delta >= 0)) return;
          if (!event.cancelable) {
            if (native) scrollClamped(viewport, delta + scroller.scrollTop);
            return;
          }
        }
        event.preventDefault();
        lastSplit = event.timeStamp;
        if (delta > 0) {
          const rest = delta - scrollClamped(viewport, delta);
          if (rest > 0) scrollClamped(scroller, rest);
          return;
        }
        const rest = delta - scrollClamped(scroller, delta);
        if (rest < 0) scrollClamped(viewport, rest);
      };
      const sectionScroller = { bindScrollerRef: (element) => { scroller = element; } };
      return {
        bindViewportRef: (element) => {
          releaseViewport?.();
          releaseViewport = undefined;
          if (element === null) return;
          const onWheel = (event) => { handle(element, event); };
          element.addEventListener('wheel', onWheel, { passive: false });
          releaseViewport = () => { element.removeEventListener('wheel', onWheel); };
        },
        useSectionScroller: () => sectionScroller,
      };
    }

    const modalLayers = new WeakMap();
    const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]';

    function topModal(doc) {
      return modalLayers.get(doc)?.at(-1);
    }

    function isBehindModal(node) {
      const top = topModal(node.ownerDocument);
      return top !== undefined && top.element !== node && !top.element.contains(node);
    }

    function useModalLayer(ref, open, onClose) {
      const closeRef = useRef(onClose);
      useEffect(() => { closeRef.current = onClose; }, [onClose]);
      useEffect(() => {
        const element = ref.current;
        if (!open || element == null) return;
        const doc = element.ownerDocument;
        let stack = modalLayers.get(doc);
        if (stack === undefined) { stack = []; modalLayers.set(doc, stack); }
        const previous = doc.activeElement;
        const layer = { element, close: () => closeRef.current() };
        stack.push(layer);
        const focusables = () => [...element.querySelectorAll(FOCUSABLE)].filter(item => !item.closest('[inert], [hidden]'));
        const auto = element.querySelector('[data-modal-autofocus]') ?? focusables()[0] ?? element;
        auto.focus({ preventScroll: true });
        const keydown = (event) => {
          if (stack.at(-1) !== layer || event.defaultPrevented || event.isComposing || event.keyCode === 229
            || event.ctrlKey || event.altKey || event.metaKey) return;
          if (event.key === 'Escape' && !event.shiftKey) {
            event.preventDefault();
            if (!event.repeat) closeRef.current();
          }
          if (event.key !== 'Tab') return;
          if (doc.activeElement?.closest('[role="menu"]')) return;
          const items = focusables();
          const first = items[0] ?? element;
          const last = items.at(-1) ?? element;
          const atEdge = event.shiftKey ? doc.activeElement === first : doc.activeElement === last;
          if (doc.activeElement === element || !element.contains(doc.activeElement) || atEdge) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        };
        doc.addEventListener('keydown', keydown);
        return () => {
          const wasTop = stack.at(-1) === layer;
          stack.splice(stack.indexOf(layer), 1);
          if (stack.length === 0) modalLayers.delete(doc);
          doc.removeEventListener('keydown', keydown);
          if (wasTop) {
            const target = previous instanceof HTMLElement && previous.isConnected && !isBehindModal(previous)
              ? previous : topModal(doc)?.element;
            if (target !== undefined) target.focus({ preventScroll: true });
          }
        };
      }, [open, ref]);
    }

    function useDismissible(open, ref, menuRef, onClose) {
      const closeRef = useRef(onClose);
      useEffect(() => { closeRef.current = onClose; }, [onClose]);
      useEffect(() => {
        if (!open) return;
        const onPointerDown = (event) => {
          if (ref.current?.contains(event.target) || menuRef.current?.contains(event.target)) return;
          closeRef.current();
        };
        const onKeyDown = (event) => {
          if (event.key === 'Escape' && !event.defaultPrevented) {
            event.preventDefault();
            closeRef.current();
          }
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown);
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown);
        };
      }, [open, ref, menuRef]);
    }

    const CSS = `
.ducs-root{--dsh-sidebar-inline-padding:8px;--dsh-sidebar-row-padding:12px;--dsh-sidebar-label-gap:6px;--dsh-sidebar-paint-inset:3px;position:relative;display:flex;flex-direction:column;height:100%;min-width:0;box-sizing:border-box;background:var(--dsw-specific-sidebar-fill);color:var(--dsw-alias-label-primary);font-size:14px}
.ducs-body{flex:1 1 auto;min-height:0;display:flex}
html[data-platform='darwin'] .ducs-root{background:transparent}
.ducs-drawer{box-shadow:var(--dsw-elevation-prominent)}
.ducs-rail{position:relative;z-index:1;flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;width:52px;padding:8px;box-sizing:border-box;border-right:1px solid var(--dsw-alias-border-l2)}
.ducs-railStrip{flex:none;width:100%;height:40px}
.ducs-railOnly{width:100%;border-right:0;padding-top:18px}
html[data-platform='darwin'] .ducs-collapsed .ducs-rail,html[data-windows-titlebar] .ducs-collapsed .ducs-rail{display:none}
.ducs-railFoot{display:flex;flex-direction:column;align-items:center;gap:4px}
.ducs-railFoot>*:not(dialog){display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;min-width:0}
.ducs-railFoot>*:not(dialog)>*{margin-left:auto;margin-right:auto}
.ducs-railSettings{display:flex;justify-content:center;min-width:0;width:100%}
.ducs-railSpacer{flex:1}
.ducs-railItem{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:0;border-radius:var(--dsw-radius-md);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer}
.ducs-railItem svg,.ducs-iconBtn svg{display:block}
.ducs-railItem,.ducs-iconBtn,.ducs-brand,.ducs-fixedNew,.ducs-fixedToggle,.ducs-menu,.ducs-newBtn{-webkit-app-region:no-drag}
.ducs-railItem.ducs-active{background-color:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
@media (hover:hover){.ducs-railItem:hover{background-color:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}
.ducs-railItem:focus-visible,.ducs-iconBtn:focus-visible,.ducs-brand:focus-visible,.ducs-fixedNew:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary));outline-offset:-2px}
.ducs-railItem::after{content:attr(data-tip);position:absolute;left:calc(100% + 8px);top:50%;transform:translateY(-50%);z-index:60;padding:3px 7px;border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-tooltip-bg);color:var(--dsw-alias-tooltip-label);font-size:12px;line-height:16px;white-space:nowrap;opacity:0;pointer-events:none}
.ducs-railItem[data-tip]:hover::after,.ducs-railItem[data-tip]:focus-visible::after{opacity:1}
.ducs-railMark{display:inline-flex;align-items:center;justify-content:center}
.ducs-railOnly .ducs-toggleRail .ducs-panelIcon{display:none}
@media (hover:hover){.ducs-railOnly .ducs-toggleRail:hover .ducs-panelIcon{display:block}.ducs-railOnly .ducs-toggleRail:hover .ducs-railMark{display:none}.ducs-railOnly .ducs-toggleRail:hover{background-color:transparent}}
.ducs-more{position:relative;display:inline-flex}
.ducs-menu{position:fixed;z-index:1100;min-width:224px;max-width:min(288px,calc(100vw - 24px));max-height:min(400px,calc(100vh - 16px));overflow-y:auto;padding:4px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-overlay);box-shadow:var(--dsw-elevation-prominent)}
.ducs-col{flex:1 1 auto;min-width:0;min-height:0;display:flex;flex-direction:column;padding:0 8px;box-sizing:border-box}
.ducs-head{flex:none;display:flex;align-items:center;gap:8px;height:44px;padding:0 0 0 8px;box-sizing:border-box;-webkit-app-region:drag}
.ducs-topStrip{flex:none;display:flex;align-items:center;justify-content:flex-end;height:52px;padding:0 12px 2px 0;box-sizing:border-box;-webkit-app-region:drag}
[data-fullscreen] .ducs-topStrip{justify-content:flex-start;padding:0 0 2px 12px}
.ducs-headBrand{height:36px;margin-top:-12px}
.ducs-brand{flex:1 1 auto;min-width:0;display:inline-flex;align-items:center;gap:6px;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;overflow:hidden}
html[data-platform='darwin'] .ducs-brand{cursor:default}
.ducs-brandMark{flex:none;display:inline-flex;align-items:center;justify-content:center}
.ducs-brandName{min-width:0;display:inline-flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;font-weight:600;line-height:22px}
.ducs-headToggle{flex:none;display:inline-flex}
.ducs-iconBtn{flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
@media (hover:hover){.ducs-iconBtn:hover{background-color:var(--dsw-alias-interactive-bg-hover)}}
.ducs-newRow{flex:none;padding:2px 0 8px}
.ducs-newBtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:32px;padding:0 8px;border:0;border-radius:var(--dsw-radius-md);background-color:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);font:inherit;text-align:center;cursor:pointer}
.ducs-newBtn svg{display:block;flex:none;color:var(--dsw-alias-label-secondary)}
.ducs-newLabel{min-width:0;line-height:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (hover:hover){.ducs-newBtn:hover{background-color:color-mix(in srgb,var(--dsw-alias-interactive-bg-hover) 84%,var(--dsw-alias-label-primary))}}
.ducs-newBtn:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-brand-primary));outline-offset:-2px}
.ducs-leading{display:flex;align-items:center;gap:8px}
.ducs-scrollRegion{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.ducs-scrollArea{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-x:hidden;overflow-y:auto}
.ducs-region{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.ducs-scrollFade{position:absolute;left:0;right:0;bottom:0;height:24px;background:linear-gradient(to bottom,transparent,var(--dsw-specific-sidebar-fill));pointer-events:none}
html[data-platform='darwin'] .ducs-scrollFade{display:none}
.ducs-toast{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:80;padding:6px 12px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-tooltip-bg);color:var(--dsw-alias-tooltip-label);font-size:13px;line-height:20px}
.ducs-fixedNew{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
html[data-windows-titlebar] .ducs-fixedToggle{position:fixed;top:calc((var(--dsh-windows-titlebar-height) - 28px)/2);left:12px;z-index:30;-webkit-app-region:no-drag}
html[data-windows-titlebar] .ducs-fixedNew{position:fixed;top:calc((var(--dsh-windows-titlebar-height) - 28px)/2);left:48px;z-index:30;-webkit-app-region:no-drag}
@media (hover:hover){html[data-windows-titlebar] .ducs-fixedNew:hover{background-color:var(--dsw-alias-interactive-bg-hover)}}
html[data-windows-titlebar]:has([data-sidebar-collapsed='true']){--dsh-windows-menu-start:84px}
`;

    function Styles() {
      return h('style', { 'data-ducs-styles': '' }, CSS);
    }

    const DICTIONARIES = {
      zh: {
        'panels.unpinTooltip': '从左侧栏取消固定', 'panels.unpin': '从侧边栏取消固定{name}',
        'session.new': '新会话', 'session.new.label': '新建会话',
        'toggle.open': '打开侧边栏', 'toggle.collapse': '收起侧边栏',
        'panels.label': '全局面板', 'navigation.label': '导航', 'panels.more': '更多', 'version.copied': '版本号复制成功',
      },
      en: {
        'panels.unpinTooltip': 'Unpin from left sidebar', 'panels.unpin': 'Unpin {name} from sidebar',
        'session.new': 'New Session', 'session.new.label': 'New session',
        'toggle.open': 'Open sidebar', 'toggle.collapse': 'Collapse sidebar',
        'panels.label': 'Global panels', 'navigation.label': 'Navigation', 'panels.more': 'More', 'version.copied': 'Version copied',
      },
      ja: {
        'panels.unpinTooltip': '左サイドバーから固定解除', 'panels.unpin': '{name}をサイドバーから固定解除',
        'session.new': '新規セッション', 'session.new.label': '新規セッション',
        'toggle.open': 'サイドバーを開く', 'toggle.collapse': 'サイドバーを折りたたむ',
        'panels.label': 'グローバルパネル', 'navigation.label': 'ナビゲーション', 'panels.more': 'その他', 'version.copied': 'バージョンをコピーしました',
      },
      es: {
        'panels.unpinTooltip': 'Desanclar de la barra lateral izquierda', 'panels.unpin': 'Desfijar {name} de la barra lateral',
        'session.new': 'Nueva sesión', 'session.new.label': 'Nueva sesión',
        'toggle.open': 'Abrir barra lateral', 'toggle.collapse': 'Contraer barra lateral',
        'panels.label': 'Paneles globales', 'navigation.label': 'Navegación', 'panels.more': 'Más', 'version.copied': 'Versión copiada',
      },
      fr: {
        'panels.unpinTooltip': "Retirer l'épingle de la barre latérale gauche", 'panels.unpin': "Désépingler {name} de la barre latérale",
        'session.new': 'Nouvelle séance', 'session.new.label': 'Nouvelle séance',
        'toggle.open': 'Ouvrir la barre latérale', 'toggle.collapse': 'Réduire la barre latérale',
        'panels.label': 'Panneaux globaux', 'navigation.label': 'Navigation', 'panels.more': 'Plus', 'version.copied': 'Version copiée',
      },
      de: {
        'panels.unpinTooltip': 'Von der linken Seitenleiste lösen', 'panels.unpin': '{name} von der Seitenleiste lösen',
        'session.new': 'Neue Sitzung', 'session.new.label': 'Neue Sitzung',
        'toggle.open': 'Seitenleiste öffnen', 'toggle.collapse': 'Seitenleiste einklappen',
        'panels.label': 'Globale Bereiche', 'navigation.label': 'Navigation', 'panels.more': 'Mehr', 'version.copied': 'Version kopiert',
      },
      ru: {
        'panels.unpinTooltip': 'Открепить от левой боковой панели', 'panels.unpin': 'Открепить {name} от боковой панели',
        'session.new': 'Новая сессия', 'session.new.label': 'Новая сессия',
        'toggle.open': 'Открыть боковую панель', 'toggle.collapse': 'Свернуть боковую панель',
        'panels.label': 'Глобальные панели', 'navigation.label': 'Навигация', 'panels.more': 'Ещё', 'version.copied': 'Версия скопирована',
      },
      pt: {
        'panels.unpinTooltip': 'Soltar da barra lateral esquerda', 'panels.unpin': 'Desafixar {name} da barra lateral',
        'session.new': 'Nova sessão', 'session.new.label': 'Nova sessão',
        'toggle.open': 'Abrir barra lateral', 'toggle.collapse': 'Recolher barra lateral',
        'panels.label': 'Painéis globais', 'navigation.label': 'Navegação', 'panels.more': 'Mais', 'version.copied': 'Versão copiada',
      },
    };

    function PanelIcon({ id, size, active, renderSlot }) {
      return renderSlot('sidebar.panellist', { size, active }, { only: id });
    }

    function RailPanel({ id, label, active, selectPanel, trackEntryClick, renderFactorySlot, tipAttrs }) {
      const onClick = () => {
        trackEntryClick({ menu_name: officialEntry(id), position: 'sidebar' });
        selectPanel(id);
      };
      return h('button', {
        type: 'button',
        className: cx('ducs-railItem', active && 'ducs-active'),
        'aria-label': label,
        'aria-current': active ? 'page' : undefined,
        ...tipAttrs(label),
        onClick,
      }, renderFactorySlot('sidebar.panel.icon', { id, size: 18, active }));
    }

    function MoreMenu({ label, entries, onOpen, onPinnedChange, trackEntryClick, renderSlot, tipAttrs }) {
      const [open, setOpen] = useState(false);
      const [position, setPosition] = useState(null);
      const anchorRef = useRef(null);
      const menuRef = useRef(null);
      useDismissible(open, anchorRef, menuRef, () => setOpen(false));
      useEffect(() => {
        if (open) menuRef.current?.querySelector(FOCUSABLE)?.focus({ preventScroll: true });
      }, [open]);
      const close = () => {
        setOpen(false);
        anchorRef.current?.focus({ preventScroll: true });
      };
      const toggle = () => {
        if (!open) {
          const rect = anchorRef.current.getBoundingClientRect();
          setPosition({ left: rect.right + 6, top: Math.max(8, Math.min(rect.top, window.innerHeight - 408)) });
        }
        trackEntryClick({ menu_name: 'more', position: 'sidebar' });
        setOpen(value => !value);
      };
      const onMenuKeyDown = (event) => {
        if (event.key === 'Escape') { event.preventDefault(); close(); return; }
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        const items = [...menuRef.current.querySelectorAll('[role="menuitem"],button:not(:disabled)')]
          .filter(item => item.getAttribute('aria-disabled') !== 'true');
        if (items.length === 0) return;
        event.preventDefault();
        const index = items.indexOf(document.activeElement);
        const next = event.key === 'Home' ? 0
          : event.key === 'End' ? items.length - 1
            : index < 0 ? (event.key === 'ArrowDown' ? 0 : items.length - 1)
              : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[next].focus();
      };
      return h('div', { ref: anchorRef, className: 'ducs-more' },
        h('button', {
          type: 'button',
          className: cx('ducs-railItem', open && 'ducs-active'),
          'aria-label': label,
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          ...tipAttrs(label),
          onClick: toggle,
        }, h(Icon, { glyph: 'apps-add-outline', size: 18 })),
        open && position !== null
          ? createPortal(h('div', {
            ref: menuRef, role: 'menu', className: 'ducs-menu', style: { left: position.left, top: position.top },
            onKeyDown: onMenuKeyDown,
          }, renderSlot('sidebar.panellist.actions', { entries, onOpen: (id) => { close(); onOpen(id); }, onPinnedChange, onDismiss: close })),
          document.body)
          : null);
    }

    function Toast({ text }) {
      return h('div', { className: 'ducs-toast', role: 'status' }, text);
    }

    function CodexSidebar(props) {
      const {
        collapsed, width, drawer, startSession, toggleSidebar, selectPanel, setPinned, trackEntryClick,
        useRemoteAccess, usePanels, useEntryPins, useEntryActions, useShortcuts, usePanelInfo, t, renderSlot, renderFactorySlot,
      } = props;
      const panels = usePanels(snapshot => snapshot);
      const unpinned = useEntryPins(ids => ids);
      const activePanelId = usePanelInfo(info => info.activePanelId);
      const hasEntryActions = useEntryActions(registered => registered);
      const toggleShortcut = useShortcuts(rows => rows.find(row => row.id === 'sidebar.left.toggle'));
      const newShortcut = useShortcuts(rows => rows.find(row => row.id === 'session.new'));
      const canStartSession = useRemoteAccess('session/create');

      const darwin = isDarwin();
      const windowsTitlebar = isWindowsTitlebar();
      const wide = !collapsed;
      // Linux/Web keep a 56px host column when collapsed; macOS and the Windows titlebar hide it (0px).
      const railOnly = !wide && !windowsTitlebar;
      const toggleLabel = wide ? t('toggle.collapse') : t('toggle.open');
      const tipAttrs = (label) => (wide ? { 'data-tip': label } : { title: label });

      const [scrollHandoff] = useState(createScrollHandoff);
      const sectionHookContext = useMemo(
        () => ({ useSectionScroller: scrollHandoff.useSectionScroller }), [scrollHandoff],
      );
      const columnRef = useRef(null);
      useModalLayer(columnRef, drawer && wide, toggleSidebar);

      const [copiedToast, setCopiedToast] = useState(false);
      useEffect(() => {
        if (!copiedToast) return;
        const timer = window.setTimeout(() => { setCopiedToast(false); }, 1500);
        return () => { window.clearTimeout(timer); };
      }, [copiedToast]);

      useLayoutEffect(() => {
        if (wide) return;
        const active = document.activeElement;
        const column = columnRef.current;
        if (active && active !== document.body && active !== document.documentElement && column && !column.contains(active)) return;
        const target = document.querySelector('[data-sidebar-opener]') ?? column?.querySelector('[data-sidebar-toggle]') ?? null;
        if (target instanceof HTMLElement) target.focus({ preventScroll: true });
      }, [wide]);

      const openNewSession = () => {
        trackEntryClick({ menu_name: 'new_session', position: windowsTitlebar && !wide ? 'titlebar' : 'sidebar' });
        startSession();
      };
      const copyVersion = (event) => {
        const text = event.target.closest('[data-copy-version]')?.textContent ?? '';
        navigator.clipboard?.writeText(text).then(() => { setCopiedToast(true); }).catch(() => {});
      };
      const onBrandActivate = (event) => {
        if (event.target.closest('[data-copy-version]')) { copyVersion(event); return; }
        openNewSession();
      };

      const shownPanels = panels.filter(({ id }) => id === FIXED_PANEL_ID || !hasEntryActions || !unpinned.includes(id));
      const moreEntries = panels
        .filter(({ id }) => id !== FIXED_PANEL_ID)
        .map(({ id, label }) => ({ id, label, pinned: !unpinned.includes(id), active: id === activePanelId }));
      const brandMark = (size) => renderSlot('sidebar.brand.mark', { size }, { fallback: h(FishLogo, { size }) });
      const brandName = renderSlot('sidebar.brand.name', {}, { fallback: 'DSH' });

      const railSessionAction = railOnly && canStartSession
        ? renderSlot('sidebar.session.action', { wide: false }, { children: h('button', {
          type: 'button',
          className: 'ducs-railItem',
          'aria-label': t('session.new.label'),
          'aria-keyshortcuts': newShortcut?.aria,
          ...tipAttrs(t('session.new.label')),
          onClick: openNewSession,
        }, h(Icon, { glyph: 'new-chat-outline', size: 18 })) })
        : null;
      const columnSessionAction = canStartSession
        ? renderSlot('sidebar.session.action', { wide: true }, { children: h('button', {
          type: 'button',
          className: 'ducs-newBtn',
          'aria-keyshortcuts': newShortcut?.aria,
          onClick: openNewSession,
        }, h(Icon, { glyph: 'new-chat-outline', size: 18 }), h('span', { className: 'ducs-newLabel' }, t('session.new.label'))) })
        : null;

      const toggleButton = (key, className) => h('button', {
        key,
        'data-sidebar-toggle': true,
        'data-modal-autofocus': drawer && wide ? true : undefined,
        type: 'button',
        className,
        'aria-label': toggleLabel,
        'aria-keyshortcuts': toggleShortcut?.aria,
        ...tipAttrs(toggleLabel),
        onClick: () => { toggleSidebar(); },
      }, railOnly
        ? [
          h('span', { key: 'mark', className: 'ducs-railMark' }, brandMark(24)),
          h(Icon, { key: 'icon', glyph: 'panel-left-outline', size: 18, className: 'ducs-panelIcon' }),
          h('span', { key: 'badge' }, renderSlot('sidebar.toggle.badge', {})),
        ]
        : h(Icon, { glyph: 'panel-left-outline', size: 16 }));

      const rail = h('aside', { key: 'rail', className: cx('ducs-rail', railOnly && 'ducs-railOnly'), 'aria-label': t('navigation.label') },
        railOnly && toggleButton('rail-toggle', 'ducs-railItem ducs-toggleRail'),
        railSessionAction,
        shownPanels.map(({ id, label }) => h(RailPanel, {
          key: id, id, label, active: id === activePanelId, selectPanel, trackEntryClick, renderFactorySlot, tipAttrs,
        })),
        hasEntryActions && h(MoreMenu, {
          key: 'more', label: t('panels.more'), entries: moreEntries, onPinnedChange: setPinned, trackEntryClick, renderSlot, tipAttrs,
          onOpen: (id) => {
            trackEntryClick({ menu_name: officialEntry(id), position: 'sidebar' });
            selectPanel(id);
          },
        }),
        h('div', { key: 'spacer', className: 'ducs-railSpacer' }),
        h('div', { key: 'foot', className: 'ducs-railFoot' },
          renderSlot('sidebar.footer.action', { wide: false }),
          h('div', { className: 'ducs-railSettings' }, renderSlot('sidebar.settings', { wide: false }))));

      const brandChildren = [
        h('span', { key: 'mark', className: 'ducs-brandMark' }, brandMark(18)),
        h('span', { key: 'name', className: 'ducs-brandName' }, brandName),
      ];
      const brand = darwin
        ? h('div', { className: 'ducs-brand' }, brandChildren)
        : h('button', {
          type: 'button', className: 'ducs-brand', 'aria-label': t('session.new.label'),
          onClick: onBrandActivate,
        }, brandChildren);
      const header = h('div', { key: 'head', className: cx('ducs-head', darwin && 'ducs-headBrand'), 'data-window-drag': true },
        brand,
        !darwin && !windowsTitlebar && h('div', { className: 'ducs-headToggle' }, toggleButton('head-toggle', 'ducs-iconBtn')));
      const topStrip = darwin
        ? h('div', { key: 'strip', className: 'ducs-topStrip', 'data-window-drag': true }, toggleButton('strip-toggle', 'ducs-iconBtn'))
        : null;

      const body = h('div', { key: 'body', className: 'ducs-scrollRegion' },
        h('div', { ref: scrollHandoff.bindViewportRef, className: 'ducs-scrollArea', 'data-sidebar-scrollport': '' },
          h('div', { className: 'ducs-region' }, renderSlot('sidebar.workspaces', { wide: true, expandSidebar: () => { if (collapsed) toggleSidebar(); } }, { hookContext: sectionHookContext }))),
        h('span', { className: 'ducs-scrollFade', 'aria-hidden': 'true' }));

      const column = wide ? h('section', { key: 'col', className: 'ducs-col' }, header,
        columnSessionAction && h('div', { key: 'new', className: 'ducs-newRow' }, columnSessionAction), body) : null;

      const fixedControls = windowsTitlebar
        ? [
          toggleButton('fixed-toggle', 'ducs-iconBtn ducs-fixedToggle'),
          !wide && canStartSession && h('button', {
            key: 'fixed-new', type: 'button', className: 'ducs-fixedNew',
            'aria-label': t('session.new.label'), 'aria-keyshortcuts': newShortcut?.aria, onClick: openNewSession,
          }, h(Icon, { glyph: 'new-chat-outline', size: 16 })),
        ]
        : null;

      return h('div', {
        ref: columnRef,
        className: cx('ducs-root', !wide && 'ducs-collapsed', drawer && wide && 'ducs-drawer'),
        role: drawer && wide ? 'dialog' : undefined,
        'aria-modal': drawer && wide ? true : undefined,
        'aria-label': drawer && wide ? t('navigation.label') : undefined,
        tabIndex: drawer && wide ? -1 : undefined,
        'data-shortcut-modal': drawer && wide ? 'sidebar' : undefined,
        style: wide ? { width } : undefined,
      },
      h(Styles, { key: 'styles' }),
      topStrip,
      h('div', { key: 'row', className: 'ducs-body' }, fixedControls, rail, column),
      copiedToast && h(Toast, { key: 'toast', text: t('version.copied') }));
    }

    function HeaderLeadingControls({ toggleSidebar, startSession, trackEntryClick, useRemoteAccess, useShortcuts, t }) {
      const canStartSession = useRemoteAccess('session/create');
      const shortcut = useShortcuts(rows => rows.find(row => row.id === 'sidebar.left.toggle'));
      const newShortcut = useShortcuts(rows => rows.find(row => row.id === 'session.new'));
      return h('div', { className: 'ducs-leading' },
        h(Styles),
        h('button', {
          'data-sidebar-opener': true, type: 'button', className: 'ducs-iconBtn',
          'aria-label': t('toggle.open'), 'aria-keyshortcuts': shortcut?.aria, title: t('toggle.open'),
          onClick: () => { toggleSidebar(); },
        }, h(Icon, { glyph: 'panel-left-outline', size: 16 })),
        isDesktop() && canStartSession && h('button', {
          type: 'button', className: 'ducs-iconBtn',
          'aria-label': t('session.new.label'), 'aria-keyshortcuts': newShortcut?.aria, title: t('session.new.label'),
          onClick: () => {
            trackEntryClick({ menu_name: 'new_session', position: 'titlebar' });
            startSession();
          },
        }, h(Icon, { glyph: 'new-chat-outline', size: 16 })));
    }

    const SIDEBAR_SECTION_INJECT = {
      hooks: { sectionScroller: (_standard, { useSectionScroller }) => useSectionScroller },
    };

    return {
      inject: ['slots', 'layout', 'uiWorkspace', 'locale', 'shortcuts'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), 'codex-style: dictionaries');
        const panels = createSnapshotStore([]);
        const syncPanels = () => {
          const next = ctx.slots.entriesOfSlot('sidebar.panellist').map(({ options }) => ({
            id: options.id,
            order: options.order ?? 0,
            label: resolveSlotLabel(options.label) ?? options.id,
          })).sort((a, b) => a.order - b.order);
          const previous = panels.getSnapshot();
          if (previous.length === next.length && previous.every((panel, index) => {
            const candidate = next[index];
            return panel.id === candidate.id && panel.order === candidate.order && panel.label === candidate.label;
          })) return;
          panels.set(next);
        };
        ctx.effect(() => ctx.slots.subscribe('sidebar.panellist', syncPanels), 'codex-style: panel entries');
        ctx.effect(() => ctx.locale.subscribe(syncPanels), 'codex-style: panel labels');
        syncPanels();
        const panelPins = createPanelPins();
        const entryActions = {
          getSnapshot: () => ctx.slots.entriesOfSlot('sidebar.panellist.actions').length > 0,
          subscribe: (listener) => ctx.slots.subscribe('sidebar.panellist.actions', listener),
        };
        const injectProps = () => ({
          startSession: (workspaceId) => { ctx.get('uiWorkspace').startSession(workspaceId); },
          toggleSidebar: () => { ctx.layout.toggleSidebar(); },
          selectPanel: (id) => { ctx.layout.selectPanel(id); },
          setPinned: panelPins.setPinned,
          trackEntryClick: (attributes) => { ctx.get('productAnalytics')?.track('sidebar_menu_click', attributes); },
          hooks: { panels, shortcuts: ctx.shortcuts.catalog, entryPins: panelPins.unpinned, entryActions },
        });
        ctx.slots.inject('sidebar', function* () {
          yield ctx.slots.registerFactory({
            name: 'sidebar.panel.icon', scope: 'root',
            children: { 'sidebar.panellist': { kind: 'list', scope: 'root' } },
          }, PanelIcon);
          yield ctx.slots.register({
            name: 'sidebar',
            locale: NS,
            children: {
              'sidebar.brand.mark': { kind: 'single', scope: 'root' },
              'sidebar.brand.name': { kind: 'single', scope: 'root' },
              'sidebar.toggle.badge': { kind: 'single', scope: 'root' },
              'sidebar.panellist.actions': { kind: 'list', scope: 'root' },
              'sidebar.workspaces': { kind: 'single', scope: 'root', inject: SIDEBAR_SECTION_INJECT },
              'sidebar.settings': { kind: 'single', scope: 'root' },
              'sidebar.footer.action': { kind: 'list', scope: 'root' },
              'sidebar.session.action': { kind: 'hoc', scope: 'root' },
            },
            inject: injectProps,
          }, CodexSidebar);
        });
        ctx.slots.inject('shell.leading', () => ctx.slots.register({ name: 'shell.leading', locale: NS, inject: injectProps }, HeaderLeadingControls));
      },
    };
  },
});
