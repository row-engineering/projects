
(function(l, r) { if (l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (window.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(window.document);
var app = (function () {
    'use strict';

    function noop$2() { }
    const identity$1 = x => x;
    function assign(tar, src) {
        // @ts-ignore
        for (const k in src)
            tar[k] = src[k];
        return tar;
    }
    function add_location(element, file, line, column, char) {
        element.__svelte_meta = {
            loc: { file, line, column, char }
        };
    }
    function run(fn) {
        return fn();
    }
    function blank_object() {
        return Object.create(null);
    }
    function run_all(fns) {
        fns.forEach(run);
    }
    function is_function(thing) {
        return typeof thing === 'function';
    }
    function safe_not_equal(a, b) {
        return a != a ? b == b : a !== b || ((a && typeof a === 'object') || typeof a === 'function');
    }
    function is_empty(obj) {
        return Object.keys(obj).length === 0;
    }
    function validate_store(store, name) {
        if (store != null && typeof store.subscribe !== 'function') {
            throw new Error(`'${name}' is not a store with a 'subscribe' method`);
        }
    }
    function subscribe(store, ...callbacks) {
        if (store == null) {
            return noop$2;
        }
        const unsub = store.subscribe(...callbacks);
        return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
    }
    function component_subscribe(component, store, callback) {
        component.$$.on_destroy.push(subscribe(store, callback));
    }
    function null_to_empty(value) {
        return value == null ? '' : value;
    }
    function set_store_value(store, ret, value = ret) {
        store.set(value);
        return ret;
    }

    const is_client = typeof window !== 'undefined';
    let now$1 = is_client
        ? () => window.performance.now()
        : () => Date.now();
    let raf = is_client ? cb => requestAnimationFrame(cb) : noop$2;

    const tasks = new Set();
    function run_tasks(now) {
        tasks.forEach(task => {
            if (!task.c(now)) {
                tasks.delete(task);
                task.f();
            }
        });
        if (tasks.size !== 0)
            raf(run_tasks);
    }
    /**
     * Creates a new task that runs on each raf frame
     * until it returns a falsy value or is aborted
     */
    function loop(callback) {
        let task;
        if (tasks.size === 0)
            raf(run_tasks);
        return {
            promise: new Promise(fulfill => {
                tasks.add(task = { c: callback, f: fulfill });
            }),
            abort() {
                tasks.delete(task);
            }
        };
    }

    function append(target, node) {
        target.appendChild(node);
    }
    function insert(target, node, anchor) {
        target.insertBefore(node, anchor || null);
    }
    function detach(node) {
        node.parentNode.removeChild(node);
    }
    function destroy_each(iterations, detaching) {
        for (let i = 0; i < iterations.length; i += 1) {
            if (iterations[i])
                iterations[i].d(detaching);
        }
    }
    function element(name) {
        return document.createElement(name);
    }
    function svg_element(name) {
        return document.createElementNS('http://www.w3.org/2000/svg', name);
    }
    function text(data) {
        return document.createTextNode(data);
    }
    function space() {
        return text(' ');
    }
    function empty$2() {
        return text('');
    }
    function listen(node, event, handler, options) {
        node.addEventListener(event, handler, options);
        return () => node.removeEventListener(event, handler, options);
    }
    function attr(node, attribute, value) {
        if (value == null)
            node.removeAttribute(attribute);
        else if (node.getAttribute(attribute) !== value)
            node.setAttribute(attribute, value);
    }
    function children$2(element) {
        return Array.from(element.childNodes);
    }
    function set_style(node, key, value, important) {
        node.style.setProperty(key, value, important ? 'important' : '');
    }
    // unfortunately this can't be a constant as that wouldn't be tree-shakeable
    // so we cache the result instead
    let crossorigin;
    function is_crossorigin() {
        if (crossorigin === undefined) {
            crossorigin = false;
            try {
                if (typeof window !== 'undefined' && window.parent) {
                    void window.parent.document;
                }
            }
            catch (error) {
                crossorigin = true;
            }
        }
        return crossorigin;
    }
    function add_resize_listener(node, fn) {
        const computed_style = getComputedStyle(node);
        if (computed_style.position === 'static') {
            node.style.position = 'relative';
        }
        const iframe = element('iframe');
        iframe.setAttribute('style', 'display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; ' +
            'overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;');
        iframe.setAttribute('aria-hidden', 'true');
        iframe.tabIndex = -1;
        const crossorigin = is_crossorigin();
        let unsubscribe;
        if (crossorigin) {
            iframe.src = "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}</script>";
            unsubscribe = listen(window, 'message', (event) => {
                if (event.source === iframe.contentWindow)
                    fn();
            });
        }
        else {
            iframe.src = 'about:blank';
            iframe.onload = () => {
                unsubscribe = listen(iframe.contentWindow, 'resize', fn);
            };
        }
        append(node, iframe);
        return () => {
            if (crossorigin) {
                unsubscribe();
            }
            else if (unsubscribe && iframe.contentWindow) {
                unsubscribe();
            }
            detach(iframe);
        };
    }
    function toggle_class(element, name, toggle) {
        element.classList[toggle ? 'add' : 'remove'](name);
    }
    function custom_event(type, detail) {
        const e = document.createEvent('CustomEvent');
        e.initCustomEvent(type, false, false, detail);
        return e;
    }

    const active_docs = new Set();
    let active = 0;
    // https://github.com/darkskyapp/string-hash/blob/master/index.js
    function hash(str) {
        let hash = 5381;
        let i = str.length;
        while (i--)
            hash = ((hash << 5) - hash) ^ str.charCodeAt(i);
        return hash >>> 0;
    }
    function create_rule(node, a, b, duration, delay, ease, fn, uid = 0) {
        const step = 16.666 / duration;
        let keyframes = '{\n';
        for (let p = 0; p <= 1; p += step) {
            const t = a + (b - a) * ease(p);
            keyframes += p * 100 + `%{${fn(t, 1 - t)}}\n`;
        }
        const rule = keyframes + `100% {${fn(b, 1 - b)}}\n}`;
        const name = `__svelte_${hash(rule)}_${uid}`;
        const doc = node.ownerDocument;
        active_docs.add(doc);
        const stylesheet = doc.__svelte_stylesheet || (doc.__svelte_stylesheet = doc.head.appendChild(element('style')).sheet);
        const current_rules = doc.__svelte_rules || (doc.__svelte_rules = {});
        if (!current_rules[name]) {
            current_rules[name] = true;
            stylesheet.insertRule(`@keyframes ${name} ${rule}`, stylesheet.cssRules.length);
        }
        const animation = node.style.animation || '';
        node.style.animation = `${animation ? `${animation}, ` : ''}${name} ${duration}ms linear ${delay}ms 1 both`;
        active += 1;
        return name;
    }
    function delete_rule(node, name) {
        const previous = (node.style.animation || '').split(', ');
        const next = previous.filter(name
            ? anim => anim.indexOf(name) < 0 // remove specific animation
            : anim => anim.indexOf('__svelte') === -1 // remove all Svelte animations
        );
        const deleted = previous.length - next.length;
        if (deleted) {
            node.style.animation = next.join(', ');
            active -= deleted;
            if (!active)
                clear_rules();
        }
    }
    function clear_rules() {
        raf(() => {
            if (active)
                return;
            active_docs.forEach(doc => {
                const stylesheet = doc.__svelte_stylesheet;
                let i = stylesheet.cssRules.length;
                while (i--)
                    stylesheet.deleteRule(i);
                doc.__svelte_rules = {};
            });
            active_docs.clear();
        });
    }

    let current_component;
    function set_current_component(component) {
        current_component = component;
    }
    function get_current_component() {
        if (!current_component)
            throw new Error('Function called outside component initialization');
        return current_component;
    }
    function onMount(fn) {
        get_current_component().$$.on_mount.push(fn);
    }

    const dirty_components = [];
    const binding_callbacks = [];
    const render_callbacks = [];
    const flush_callbacks = [];
    const resolved_promise = Promise.resolve();
    let update_scheduled = false;
    function schedule_update() {
        if (!update_scheduled) {
            update_scheduled = true;
            resolved_promise.then(flush);
        }
    }
    function add_render_callback(fn) {
        render_callbacks.push(fn);
    }
    let flushing = false;
    const seen_callbacks = new Set();
    function flush() {
        if (flushing)
            return;
        flushing = true;
        do {
            // first, call beforeUpdate functions
            // and update components
            for (let i = 0; i < dirty_components.length; i += 1) {
                const component = dirty_components[i];
                set_current_component(component);
                update(component.$$);
            }
            set_current_component(null);
            dirty_components.length = 0;
            while (binding_callbacks.length)
                binding_callbacks.pop()();
            // then, once components are updated, call
            // afterUpdate functions. This may cause
            // subsequent updates...
            for (let i = 0; i < render_callbacks.length; i += 1) {
                const callback = render_callbacks[i];
                if (!seen_callbacks.has(callback)) {
                    // ...so guard against infinite loops
                    seen_callbacks.add(callback);
                    callback();
                }
            }
            render_callbacks.length = 0;
        } while (dirty_components.length);
        while (flush_callbacks.length) {
            flush_callbacks.pop()();
        }
        update_scheduled = false;
        flushing = false;
        seen_callbacks.clear();
    }
    function update($$) {
        if ($$.fragment !== null) {
            $$.update();
            run_all($$.before_update);
            const dirty = $$.dirty;
            $$.dirty = [-1];
            $$.fragment && $$.fragment.p($$.ctx, dirty);
            $$.after_update.forEach(add_render_callback);
        }
    }

    let promise;
    function wait() {
        if (!promise) {
            promise = Promise.resolve();
            promise.then(() => {
                promise = null;
            });
        }
        return promise;
    }
    function dispatch$1(node, direction, kind) {
        node.dispatchEvent(custom_event(`${direction ? 'intro' : 'outro'}${kind}`));
    }
    const outroing = new Set();
    let outros;
    function group_outros() {
        outros = {
            r: 0,
            c: [],
            p: outros // parent group
        };
    }
    function check_outros() {
        if (!outros.r) {
            run_all(outros.c);
        }
        outros = outros.p;
    }
    function transition_in(block, local) {
        if (block && block.i) {
            outroing.delete(block);
            block.i(local);
        }
    }
    function transition_out(block, local, detach, callback) {
        if (block && block.o) {
            if (outroing.has(block))
                return;
            outroing.add(block);
            outros.c.push(() => {
                outroing.delete(block);
                if (callback) {
                    if (detach)
                        block.d(1);
                    callback();
                }
            });
            block.o(local);
        }
    }
    const null_transition = { duration: 0 };
    function create_in_transition(node, fn, params) {
        let config = fn(node, params);
        let running = false;
        let animation_name;
        let task;
        let uid = 0;
        function cleanup() {
            if (animation_name)
                delete_rule(node, animation_name);
        }
        function go() {
            const { delay = 0, duration = 300, easing = identity$1, tick = noop$2, css } = config || null_transition;
            if (css)
                animation_name = create_rule(node, 0, 1, duration, delay, easing, css, uid++);
            tick(0, 1);
            const start_time = now$1() + delay;
            const end_time = start_time + duration;
            if (task)
                task.abort();
            running = true;
            add_render_callback(() => dispatch$1(node, true, 'start'));
            task = loop(now => {
                if (running) {
                    if (now >= end_time) {
                        tick(1, 0);
                        dispatch$1(node, true, 'end');
                        cleanup();
                        return running = false;
                    }
                    if (now >= start_time) {
                        const t = easing((now - start_time) / duration);
                        tick(t, 1 - t);
                    }
                }
                return running;
            });
        }
        let started = false;
        return {
            start() {
                if (started)
                    return;
                delete_rule(node);
                if (is_function(config)) {
                    config = config();
                    wait().then(go);
                }
                else {
                    go();
                }
            },
            invalidate() {
                started = false;
            },
            end() {
                if (running) {
                    cleanup();
                    running = false;
                }
            }
        };
    }

    const globals = (typeof window !== 'undefined'
        ? window
        : typeof globalThis !== 'undefined'
            ? globalThis
            : global);
    function create_component(block) {
        block && block.c();
    }
    function mount_component(component, target, anchor, customElement) {
        const { fragment, on_mount, on_destroy, after_update } = component.$$;
        fragment && fragment.m(target, anchor);
        if (!customElement) {
            // onMount happens before the initial afterUpdate
            add_render_callback(() => {
                const new_on_destroy = on_mount.map(run).filter(is_function);
                if (on_destroy) {
                    on_destroy.push(...new_on_destroy);
                }
                else {
                    // Edge case - component was destroyed immediately,
                    // most likely as a result of a binding initialising
                    run_all(new_on_destroy);
                }
                component.$$.on_mount = [];
            });
        }
        after_update.forEach(add_render_callback);
    }
    function destroy_component(component, detaching) {
        const $$ = component.$$;
        if ($$.fragment !== null) {
            run_all($$.on_destroy);
            $$.fragment && $$.fragment.d(detaching);
            // TODO null out other refs, including component.$$ (but need to
            // preserve final state?)
            $$.on_destroy = $$.fragment = null;
            $$.ctx = [];
        }
    }
    function make_dirty(component, i) {
        if (component.$$.dirty[0] === -1) {
            dirty_components.push(component);
            schedule_update();
            component.$$.dirty.fill(0);
        }
        component.$$.dirty[(i / 31) | 0] |= (1 << (i % 31));
    }
    function init(component, options, instance, create_fragment, not_equal, props, dirty = [-1]) {
        const parent_component = current_component;
        set_current_component(component);
        const $$ = component.$$ = {
            fragment: null,
            ctx: null,
            // state
            props,
            update: noop$2,
            not_equal,
            bound: blank_object(),
            // lifecycle
            on_mount: [],
            on_destroy: [],
            on_disconnect: [],
            before_update: [],
            after_update: [],
            context: new Map(parent_component ? parent_component.$$.context : options.context || []),
            // everything else
            callbacks: blank_object(),
            dirty,
            skip_bound: false
        };
        let ready = false;
        $$.ctx = instance
            ? instance(component, options.props || {}, (i, ret, ...rest) => {
                const value = rest.length ? rest[0] : ret;
                if ($$.ctx && not_equal($$.ctx[i], $$.ctx[i] = value)) {
                    if (!$$.skip_bound && $$.bound[i])
                        $$.bound[i](value);
                    if (ready)
                        make_dirty(component, i);
                }
                return ret;
            })
            : [];
        $$.update();
        ready = true;
        run_all($$.before_update);
        // `false` as a special case of no DOM component
        $$.fragment = create_fragment ? create_fragment($$.ctx) : false;
        if (options.target) {
            if (options.hydrate) {
                const nodes = children$2(options.target);
                // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
                $$.fragment && $$.fragment.l(nodes);
                nodes.forEach(detach);
            }
            else {
                // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
                $$.fragment && $$.fragment.c();
            }
            if (options.intro)
                transition_in(component.$$.fragment);
            mount_component(component, options.target, options.anchor, options.customElement);
            flush();
        }
        set_current_component(parent_component);
    }
    /**
     * Base class for Svelte components. Used when dev=false.
     */
    class SvelteComponent {
        $destroy() {
            destroy_component(this, 1);
            this.$destroy = noop$2;
        }
        $on(type, callback) {
            const callbacks = (this.$$.callbacks[type] || (this.$$.callbacks[type] = []));
            callbacks.push(callback);
            return () => {
                const index = callbacks.indexOf(callback);
                if (index !== -1)
                    callbacks.splice(index, 1);
            };
        }
        $set($$props) {
            if (this.$$set && !is_empty($$props)) {
                this.$$.skip_bound = true;
                this.$$set($$props);
                this.$$.skip_bound = false;
            }
        }
    }

    function dispatch_dev(type, detail) {
        document.dispatchEvent(custom_event(type, Object.assign({ version: '3.38.2' }, detail)));
    }
    function append_dev(target, node) {
        dispatch_dev('SvelteDOMInsert', { target, node });
        append(target, node);
    }
    function insert_dev(target, node, anchor) {
        dispatch_dev('SvelteDOMInsert', { target, node, anchor });
        insert(target, node, anchor);
    }
    function detach_dev(node) {
        dispatch_dev('SvelteDOMRemove', { node });
        detach(node);
    }
    function listen_dev(node, event, handler, options, has_prevent_default, has_stop_propagation) {
        const modifiers = options === true ? ['capture'] : options ? Array.from(Object.keys(options)) : [];
        if (has_prevent_default)
            modifiers.push('preventDefault');
        if (has_stop_propagation)
            modifiers.push('stopPropagation');
        dispatch_dev('SvelteDOMAddEventListener', { node, event, handler, modifiers });
        const dispose = listen(node, event, handler, options);
        return () => {
            dispatch_dev('SvelteDOMRemoveEventListener', { node, event, handler, modifiers });
            dispose();
        };
    }
    function attr_dev(node, attribute, value) {
        attr(node, attribute, value);
        if (value == null)
            dispatch_dev('SvelteDOMRemoveAttribute', { node, attribute });
        else
            dispatch_dev('SvelteDOMSetAttribute', { node, attribute, value });
    }
    function validate_each_argument(arg) {
        if (typeof arg !== 'string' && !(arg && typeof arg === 'object' && 'length' in arg)) {
            let msg = '{#each} only iterates over array-like objects.';
            if (typeof Symbol === 'function' && arg && Symbol.iterator in arg) {
                msg += ' You can use a spread to convert this iterable into an array.';
            }
            throw new Error(msg);
        }
    }
    function validate_slots(name, slot, keys) {
        for (const slot_key of Object.keys(slot)) {
            if (!~keys.indexOf(slot_key)) {
                console.warn(`<${name}> received an unexpected slot "${slot_key}".`);
            }
        }
    }
    /**
     * Base class for Svelte components with some minor dev-enhancements. Used when dev=true.
     */
    class SvelteComponentDev extends SvelteComponent {
        constructor(options) {
            if (!options || (!options.target && !options.$$inline)) {
                throw new Error("'target' is a required option");
            }
            super();
        }
        $destroy() {
            super.$destroy();
            this.$destroy = () => {
                console.warn('Component was already destroyed'); // eslint-disable-line no-console
            };
        }
        $capture_state() { }
        $inject_state() { }
    }

    var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

    function getDefaultExportFromCjs (x) {
    	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
    }

    function createCommonjsModule(fn) {
      var module = { exports: {} };
    	return fn(module, module.exports), module.exports;
    }

    /**
     * lodash (Custom Build) <https://lodash.com/>
     * Build: `lodash modularize exports="npm" -o ./`
     * Copyright jQuery Foundation and other contributors <https://jquery.org/>
     * Released under MIT license <https://lodash.com/license>
     * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
     * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
     */

    /** Used as the `TypeError` message for "Functions" methods. */
    var FUNC_ERROR_TEXT = 'Expected a function';

    /** Used as references for various `Number` constants. */
    var NAN = 0 / 0;

    /** `Object#toString` result references. */
    var symbolTag = '[object Symbol]';

    /** Used to match leading and trailing whitespace. */
    var reTrim = /^\s+|\s+$/g;

    /** Used to detect bad signed hexadecimal string values. */
    var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;

    /** Used to detect binary string values. */
    var reIsBinary = /^0b[01]+$/i;

    /** Used to detect octal string values. */
    var reIsOctal = /^0o[0-7]+$/i;

    /** Built-in method references without a dependency on `root`. */
    var freeParseInt = parseInt;

    /** Detect free variable `global` from Node.js. */
    var freeGlobal = typeof commonjsGlobal == 'object' && commonjsGlobal && commonjsGlobal.Object === Object && commonjsGlobal;

    /** Detect free variable `self`. */
    var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

    /** Used as a reference to the global object. */
    var root$2 = freeGlobal || freeSelf || Function('return this')();

    /** Used for built-in method references. */
    var objectProto = Object.prototype;

    /**
     * Used to resolve the
     * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
     * of values.
     */
    var objectToString = objectProto.toString;

    /* Built-in method references for those with the same name as other `lodash` methods. */
    var nativeMax = Math.max,
        nativeMin = Math.min;

    /**
     * Gets the timestamp of the number of milliseconds that have elapsed since
     * the Unix epoch (1 January 1970 00:00:00 UTC).
     *
     * @static
     * @memberOf _
     * @since 2.4.0
     * @category Date
     * @returns {number} Returns the timestamp.
     * @example
     *
     * _.defer(function(stamp) {
     *   console.log(_.now() - stamp);
     * }, _.now());
     * // => Logs the number of milliseconds it took for the deferred invocation.
     */
    var now = function() {
      return root$2.Date.now();
    };

    /**
     * Creates a debounced function that delays invoking `func` until after `wait`
     * milliseconds have elapsed since the last time the debounced function was
     * invoked. The debounced function comes with a `cancel` method to cancel
     * delayed `func` invocations and a `flush` method to immediately invoke them.
     * Provide `options` to indicate whether `func` should be invoked on the
     * leading and/or trailing edge of the `wait` timeout. The `func` is invoked
     * with the last arguments provided to the debounced function. Subsequent
     * calls to the debounced function return the result of the last `func`
     * invocation.
     *
     * **Note:** If `leading` and `trailing` options are `true`, `func` is
     * invoked on the trailing edge of the timeout only if the debounced function
     * is invoked more than once during the `wait` timeout.
     *
     * If `wait` is `0` and `leading` is `false`, `func` invocation is deferred
     * until to the next tick, similar to `setTimeout` with a timeout of `0`.
     *
     * See [David Corbacho's article](https://css-tricks.com/debouncing-throttling-explained-examples/)
     * for details over the differences between `_.debounce` and `_.throttle`.
     *
     * @static
     * @memberOf _
     * @since 0.1.0
     * @category Function
     * @param {Function} func The function to debounce.
     * @param {number} [wait=0] The number of milliseconds to delay.
     * @param {Object} [options={}] The options object.
     * @param {boolean} [options.leading=false]
     *  Specify invoking on the leading edge of the timeout.
     * @param {number} [options.maxWait]
     *  The maximum time `func` is allowed to be delayed before it's invoked.
     * @param {boolean} [options.trailing=true]
     *  Specify invoking on the trailing edge of the timeout.
     * @returns {Function} Returns the new debounced function.
     * @example
     *
     * // Avoid costly calculations while the window size is in flux.
     * jQuery(window).on('resize', _.debounce(calculateLayout, 150));
     *
     * // Invoke `sendMail` when clicked, debouncing subsequent calls.
     * jQuery(element).on('click', _.debounce(sendMail, 300, {
     *   'leading': true,
     *   'trailing': false
     * }));
     *
     * // Ensure `batchLog` is invoked once after 1 second of debounced calls.
     * var debounced = _.debounce(batchLog, 250, { 'maxWait': 1000 });
     * var source = new EventSource('/stream');
     * jQuery(source).on('message', debounced);
     *
     * // Cancel the trailing debounced invocation.
     * jQuery(window).on('popstate', debounced.cancel);
     */
    function debounce(func, wait, options) {
      var lastArgs,
          lastThis,
          maxWait,
          result,
          timerId,
          lastCallTime,
          lastInvokeTime = 0,
          leading = false,
          maxing = false,
          trailing = true;

      if (typeof func != 'function') {
        throw new TypeError(FUNC_ERROR_TEXT);
      }
      wait = toNumber(wait) || 0;
      if (isObject(options)) {
        leading = !!options.leading;
        maxing = 'maxWait' in options;
        maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
        trailing = 'trailing' in options ? !!options.trailing : trailing;
      }

      function invokeFunc(time) {
        var args = lastArgs,
            thisArg = lastThis;

        lastArgs = lastThis = undefined;
        lastInvokeTime = time;
        result = func.apply(thisArg, args);
        return result;
      }

      function leadingEdge(time) {
        // Reset any `maxWait` timer.
        lastInvokeTime = time;
        // Start the timer for the trailing edge.
        timerId = setTimeout(timerExpired, wait);
        // Invoke the leading edge.
        return leading ? invokeFunc(time) : result;
      }

      function remainingWait(time) {
        var timeSinceLastCall = time - lastCallTime,
            timeSinceLastInvoke = time - lastInvokeTime,
            result = wait - timeSinceLastCall;

        return maxing ? nativeMin(result, maxWait - timeSinceLastInvoke) : result;
      }

      function shouldInvoke(time) {
        var timeSinceLastCall = time - lastCallTime,
            timeSinceLastInvoke = time - lastInvokeTime;

        // Either this is the first call, activity has stopped and we're at the
        // trailing edge, the system time has gone backwards and we're treating
        // it as the trailing edge, or we've hit the `maxWait` limit.
        return (lastCallTime === undefined || (timeSinceLastCall >= wait) ||
          (timeSinceLastCall < 0) || (maxing && timeSinceLastInvoke >= maxWait));
      }

      function timerExpired() {
        var time = now();
        if (shouldInvoke(time)) {
          return trailingEdge(time);
        }
        // Restart the timer.
        timerId = setTimeout(timerExpired, remainingWait(time));
      }

      function trailingEdge(time) {
        timerId = undefined;

        // Only invoke if we have `lastArgs` which means `func` has been
        // debounced at least once.
        if (trailing && lastArgs) {
          return invokeFunc(time);
        }
        lastArgs = lastThis = undefined;
        return result;
      }

      function cancel() {
        if (timerId !== undefined) {
          clearTimeout(timerId);
        }
        lastInvokeTime = 0;
        lastArgs = lastCallTime = lastThis = timerId = undefined;
      }

      function flush() {
        return timerId === undefined ? result : trailingEdge(now());
      }

      function debounced() {
        var time = now(),
            isInvoking = shouldInvoke(time);

        lastArgs = arguments;
        lastThis = this;
        lastCallTime = time;

        if (isInvoking) {
          if (timerId === undefined) {
            return leadingEdge(lastCallTime);
          }
          if (maxing) {
            // Handle invocations in a tight loop.
            timerId = setTimeout(timerExpired, wait);
            return invokeFunc(lastCallTime);
          }
        }
        if (timerId === undefined) {
          timerId = setTimeout(timerExpired, wait);
        }
        return result;
      }
      debounced.cancel = cancel;
      debounced.flush = flush;
      return debounced;
    }

    /**
     * Checks if `value` is the
     * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
     * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
     *
     * @static
     * @memberOf _
     * @since 0.1.0
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is an object, else `false`.
     * @example
     *
     * _.isObject({});
     * // => true
     *
     * _.isObject([1, 2, 3]);
     * // => true
     *
     * _.isObject(_.noop);
     * // => true
     *
     * _.isObject(null);
     * // => false
     */
    function isObject(value) {
      var type = typeof value;
      return !!value && (type == 'object' || type == 'function');
    }

    /**
     * Checks if `value` is object-like. A value is object-like if it's not `null`
     * and has a `typeof` result of "object".
     *
     * @static
     * @memberOf _
     * @since 4.0.0
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
     * @example
     *
     * _.isObjectLike({});
     * // => true
     *
     * _.isObjectLike([1, 2, 3]);
     * // => true
     *
     * _.isObjectLike(_.noop);
     * // => false
     *
     * _.isObjectLike(null);
     * // => false
     */
    function isObjectLike(value) {
      return !!value && typeof value == 'object';
    }

    /**
     * Checks if `value` is classified as a `Symbol` primitive or object.
     *
     * @static
     * @memberOf _
     * @since 4.0.0
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
     * @example
     *
     * _.isSymbol(Symbol.iterator);
     * // => true
     *
     * _.isSymbol('abc');
     * // => false
     */
    function isSymbol(value) {
      return typeof value == 'symbol' ||
        (isObjectLike(value) && objectToString.call(value) == symbolTag);
    }

    /**
     * Converts `value` to a number.
     *
     * @static
     * @memberOf _
     * @since 4.0.0
     * @category Lang
     * @param {*} value The value to process.
     * @returns {number} Returns the number.
     * @example
     *
     * _.toNumber(3.2);
     * // => 3.2
     *
     * _.toNumber(Number.MIN_VALUE);
     * // => 5e-324
     *
     * _.toNumber(Infinity);
     * // => Infinity
     *
     * _.toNumber('3.2');
     * // => 3.2
     */
    function toNumber(value) {
      if (typeof value == 'number') {
        return value;
      }
      if (isSymbol(value)) {
        return NAN;
      }
      if (isObject(value)) {
        var other = typeof value.valueOf == 'function' ? value.valueOf() : value;
        value = isObject(other) ? (other + '') : other;
      }
      if (typeof value != 'string') {
        return value === 0 ? value : +value;
      }
      value = value.replace(reTrim, '');
      var isBinary = reIsBinary.test(value);
      return (isBinary || reIsOctal.test(value))
        ? freeParseInt(value.slice(2), isBinary ? 2 : 8)
        : (reIsBadHex.test(value) ? NAN : +value);
    }

    var lodash_debounce = debounce;

    const subscriber_queue = [];
    /**
     * Creates a `Readable` store that allows reading by subscription.
     * @param value initial value
     * @param {StartStopNotifier}start start and stop notifications for subscriptions
     */
    function readable(value, start) {
        return {
            subscribe: writable(value, start).subscribe
        };
    }
    /**
     * Create a `Writable` store that allows both updating and reading by subscription.
     * @param {*=}value initial value
     * @param {StartStopNotifier=}start start and stop notifications for subscriptions
     */
    function writable(value, start = noop$2) {
        let stop;
        const subscribers = [];
        function set(new_value) {
            if (safe_not_equal(value, new_value)) {
                value = new_value;
                if (stop) { // store is ready
                    const run_queue = !subscriber_queue.length;
                    for (let i = 0; i < subscribers.length; i += 1) {
                        const s = subscribers[i];
                        s[1]();
                        subscriber_queue.push(s, value);
                    }
                    if (run_queue) {
                        for (let i = 0; i < subscriber_queue.length; i += 2) {
                            subscriber_queue[i][0](subscriber_queue[i + 1]);
                        }
                        subscriber_queue.length = 0;
                    }
                }
            }
        }
        function update(fn) {
            set(fn(value));
        }
        function subscribe(run, invalidate = noop$2) {
            const subscriber = [run, invalidate];
            subscribers.push(subscriber);
            if (subscribers.length === 1) {
                stop = start(set) || noop$2;
            }
            run(value);
            return () => {
                const index = subscribers.indexOf(subscriber);
                if (index !== -1) {
                    subscribers.splice(index, 1);
                }
                if (subscribers.length === 0) {
                    stop();
                    stop = null;
                }
            };
        }
        return { set, update, subscribe };
    }
    function derived(stores, fn, initial_value) {
        const single = !Array.isArray(stores);
        const stores_array = single
            ? [stores]
            : stores;
        const auto = fn.length < 2;
        return readable(initial_value, (set) => {
            let inited = false;
            const values = [];
            let pending = 0;
            let cleanup = noop$2;
            const sync = () => {
                if (pending) {
                    return;
                }
                cleanup();
                const result = fn(single ? values[0] : values, set);
                if (auto) {
                    set(result);
                }
                else {
                    cleanup = is_function(result) ? result : noop$2;
                }
            };
            const unsubscribers = stores_array.map((store, i) => subscribe(store, (value) => {
                values[i] = value;
                pending &= ~(1 << i);
                if (inited) {
                    sync();
                }
            }, () => {
                pending |= (1 << i);
            }));
            inited = true;
            sync();
            return function stop() {
                run_all(unsubscribers);
                cleanup();
            };
        });
    }

    const windowWidth = writable(window.innerWidth);
    const windowHeight = writable(window.innerHeight);

    const isMobile = derived(windowWidth,
        $windowWidth => $windowWidth <= 568 ? true : false
    );

    derived(windowWidth,
        $windowWidth => $windowWidth > 1200 ? true : false
    );

    const hoveredType = writable(null);
    const hoveredCountry = writable(null);

    /* src/helpers/Window.svelte generated by Svelte v3.38.2 */

    const { window: window_1 } = globals;

    function create_fragment$3(ctx) {
    	let mounted;
    	let dispose;

    	const block = {
    		c: noop$2,
    		l: function claim(nodes) {
    			throw new Error("options.hydrate only works if the component was compiled with the `hydratable: true` option");
    		},
    		m: function mount(target, anchor) {
    			if (!mounted) {
    				dispose = listen_dev(
    					window_1,
    					"resize",
    					function () {
    						if (is_function(lodash_debounce(/*onResize*/ ctx[1], /*debounceDur*/ ctx[0]))) lodash_debounce(/*onResize*/ ctx[1], /*debounceDur*/ ctx[0]).apply(this, arguments);
    					},
    					false,
    					false,
    					false
    				);

    				mounted = true;
    			}
    		},
    		p: function update(new_ctx, [dirty]) {
    			ctx = new_ctx;
    		},
    		i: noop$2,
    		o: noop$2,
    		d: function destroy(detaching) {
    			mounted = false;
    			dispose();
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_fragment$3.name,
    		type: "component",
    		source: "",
    		ctx
    	});

    	return block;
    }

    function instance$3($$self, $$props, $$invalidate) {
    	let $windowWidth;
    	let $windowHeight;
    	validate_store(windowWidth, "windowWidth");
    	component_subscribe($$self, windowWidth, $$value => $$invalidate(2, $windowWidth = $$value));
    	validate_store(windowHeight, "windowHeight");
    	component_subscribe($$self, windowHeight, $$value => $$invalidate(3, $windowHeight = $$value));
    	let { $$slots: slots = {}, $$scope } = $$props;
    	validate_slots("Window", slots, []);
    	let { debounceDur = 50 } = $$props;

    	const onResize = () => {
    		set_store_value(windowWidth, $windowWidth = window.innerWidth, $windowWidth);
    		set_store_value(windowHeight, $windowHeight = window.innerHeight, $windowHeight);

    		var message = {
    			type: "height",
    			content: document.body.clientHeight
    		};

    		window.parent.postMessage(JSON.stringify(message), location.origin);
    	};

    	onMount(() => {
    		onResize();
    	});

    	const writable_props = ["debounceDur"];

    	Object.keys($$props).forEach(key => {
    		if (!~writable_props.indexOf(key) && key.slice(0, 2) !== "$$") console.warn(`<Window> was created with unknown prop '${key}'`);
    	});

    	$$self.$$set = $$props => {
    		if ("debounceDur" in $$props) $$invalidate(0, debounceDur = $$props.debounceDur);
    	};

    	$$self.$capture_state = () => ({
    		debounce: lodash_debounce,
    		onMount,
    		windowWidth,
    		windowHeight,
    		debounceDur,
    		onResize,
    		$windowWidth,
    		$windowHeight
    	});

    	$$self.$inject_state = $$props => {
    		if ("debounceDur" in $$props) $$invalidate(0, debounceDur = $$props.debounceDur);
    	};

    	if ($$props && "$$inject" in $$props) {
    		$$self.$inject_state($$props.$$inject);
    	}

    	return [debounceDur, onResize];
    }

    class Window extends SvelteComponentDev {
    	constructor(options) {
    		super(options);
    		init(this, options, instance$3, create_fragment$3, safe_not_equal, { debounceDur: 0 });

    		dispatch_dev("SvelteRegisterComponent", {
    			component: this,
    			tagName: "Window",
    			options,
    			id: create_fragment$3.name
    		});
    	}

    	get debounceDur() {
    		throw new Error("<Window>: Props cannot be read directly from the component instance unless compiling with 'accessors: true' or '<svelte:options accessors/>'");
    	}

    	set debounceDur(value) {
    		throw new Error("<Window>: Props cannot be set directly on the component instance unless compiling with 'accessors: true' or '<svelte:options accessors/>'");
    	}
    }

    /* src/helpers/FallbacksListener.svelte generated by Svelte v3.38.2 */

    function create_fragment$2(ctx) {
    	const block = {
    		c: noop$2,
    		l: function claim(nodes) {
    			throw new Error("options.hydrate only works if the component was compiled with the `hydratable: true` option");
    		},
    		m: noop$2,
    		p: noop$2,
    		i: noop$2,
    		o: noop$2,
    		d: noop$2
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_fragment$2.name,
    		type: "component",
    		source: "",
    		ctx
    	});

    	return block;
    }

    function instance$2($$self, $$props, $$invalidate) {
    	let { $$slots: slots = {}, $$scope } = $$props;
    	validate_slots("FallbacksListener", slots, []);

    	onMount(() => {
    		const fallbacks = new URLSearchParams(window.location.search).get("fallbacks");
    		const chart = document.getElementsByClassName("chart-container")[0];
    		if (fallbacks) chart.classList.add("fallbacks");
    	});

    	const writable_props = [];

    	Object.keys($$props).forEach(key => {
    		if (!~writable_props.indexOf(key) && key.slice(0, 2) !== "$$") console.warn(`<FallbacksListener> was created with unknown prop '${key}'`);
    	});

    	$$self.$capture_state = () => ({ onMount });
    	return [];
    }

    class FallbacksListener extends SvelteComponentDev {
    	constructor(options) {
    		super(options);
    		init(this, options, instance$2, create_fragment$2, safe_not_equal, {});

    		dispatch_dev("SvelteRegisterComponent", {
    			component: this,
    			tagName: "FallbacksListener",
    			options,
    			id: create_fragment$2.name
    		});
    	}
    }

    // https://github.com/python/cpython/blob/a74eea238f5baba15797e2e8b570d153bc8690a7/Modules/mathmodule.c#L1423
    class Adder {
      constructor() {
        this._partials = new Float64Array(32);
        this._n = 0;
      }
      add(x) {
        const p = this._partials;
        let i = 0;
        for (let j = 0; j < this._n && j < 32; j++) {
          const y = p[j],
            hi = x + y,
            lo = Math.abs(x) < Math.abs(y) ? x - (hi - y) : y - (hi - x);
          if (lo) p[i++] = lo;
          x = hi;
        }
        p[i] = x;
        this._n = i + 1;
        return this;
      }
      valueOf() {
        const p = this._partials;
        let n = this._n, x, y, lo, hi = 0;
        if (n > 0) {
          hi = p[--n];
          while (n > 0) {
            x = hi;
            y = p[--n];
            hi = x + y;
            lo = y - (hi - x);
            if (lo) break;
          }
          if (n > 0 && ((lo < 0 && p[n - 1] < 0) || (lo > 0 && p[n - 1] > 0))) {
            y = lo * 2;
            x = hi + y;
            if (y == x - hi) hi = x;
          }
        }
        return hi;
      }
    }

    function* flatten(arrays) {
      for (const array of arrays) {
        yield* array;
      }
    }

    function merge(arrays) {
      return Array.from(flatten(arrays));
    }

    var epsilon = 1e-6;
    var epsilon2 = 1e-12;
    var pi = Math.PI;
    var halfPi = pi / 2;
    var quarterPi = pi / 4;
    var tau = pi * 2;

    var degrees = 180 / pi;
    var radians = pi / 180;

    var abs = Math.abs;
    var atan = Math.atan;
    var atan2 = Math.atan2;
    var cos = Math.cos;
    var hypot = Math.hypot;
    var sin = Math.sin;
    var sign = Math.sign || function(x) { return x > 0 ? 1 : x < 0 ? -1 : 0; };
    var sqrt = Math.sqrt;

    function acos(x) {
      return x > 1 ? 0 : x < -1 ? pi : Math.acos(x);
    }

    function asin(x) {
      return x > 1 ? halfPi : x < -1 ? -halfPi : Math.asin(x);
    }

    function noop$1() {}

    function streamGeometry(geometry, stream) {
      if (geometry && streamGeometryType.hasOwnProperty(geometry.type)) {
        streamGeometryType[geometry.type](geometry, stream);
      }
    }

    var streamObjectType = {
      Feature: function(object, stream) {
        streamGeometry(object.geometry, stream);
      },
      FeatureCollection: function(object, stream) {
        var features = object.features, i = -1, n = features.length;
        while (++i < n) streamGeometry(features[i].geometry, stream);
      }
    };

    var streamGeometryType = {
      Sphere: function(object, stream) {
        stream.sphere();
      },
      Point: function(object, stream) {
        object = object.coordinates;
        stream.point(object[0], object[1], object[2]);
      },
      MultiPoint: function(object, stream) {
        var coordinates = object.coordinates, i = -1, n = coordinates.length;
        while (++i < n) object = coordinates[i], stream.point(object[0], object[1], object[2]);
      },
      LineString: function(object, stream) {
        streamLine(object.coordinates, stream, 0);
      },
      MultiLineString: function(object, stream) {
        var coordinates = object.coordinates, i = -1, n = coordinates.length;
        while (++i < n) streamLine(coordinates[i], stream, 0);
      },
      Polygon: function(object, stream) {
        streamPolygon(object.coordinates, stream);
      },
      MultiPolygon: function(object, stream) {
        var coordinates = object.coordinates, i = -1, n = coordinates.length;
        while (++i < n) streamPolygon(coordinates[i], stream);
      },
      GeometryCollection: function(object, stream) {
        var geometries = object.geometries, i = -1, n = geometries.length;
        while (++i < n) streamGeometry(geometries[i], stream);
      }
    };

    function streamLine(coordinates, stream, closed) {
      var i = -1, n = coordinates.length - closed, coordinate;
      stream.lineStart();
      while (++i < n) coordinate = coordinates[i], stream.point(coordinate[0], coordinate[1], coordinate[2]);
      stream.lineEnd();
    }

    function streamPolygon(coordinates, stream) {
      var i = -1, n = coordinates.length;
      stream.polygonStart();
      while (++i < n) streamLine(coordinates[i], stream, 1);
      stream.polygonEnd();
    }

    function geoStream(object, stream) {
      if (object && streamObjectType.hasOwnProperty(object.type)) {
        streamObjectType[object.type](object, stream);
      } else {
        streamGeometry(object, stream);
      }
    }

    function spherical(cartesian) {
      return [atan2(cartesian[1], cartesian[0]), asin(cartesian[2])];
    }

    function cartesian(spherical) {
      var lambda = spherical[0], phi = spherical[1], cosPhi = cos(phi);
      return [cosPhi * cos(lambda), cosPhi * sin(lambda), sin(phi)];
    }

    function cartesianDot(a, b) {
      return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    }

    function cartesianCross(a, b) {
      return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    }

    // TODO return a
    function cartesianAddInPlace(a, b) {
      a[0] += b[0], a[1] += b[1], a[2] += b[2];
    }

    function cartesianScale(vector, k) {
      return [vector[0] * k, vector[1] * k, vector[2] * k];
    }

    // TODO return d
    function cartesianNormalizeInPlace(d) {
      var l = sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
      d[0] /= l, d[1] /= l, d[2] /= l;
    }

    var W0, W1,
        X0$1, Y0$1, Z0$1,
        X1$1, Y1$1, Z1$1,
        X2$1, Y2$1, Z2$1,
        lambda00, phi00, // first point
        x0$4, y0$4, z0; // previous point

    var centroidStream$1 = {
      sphere: noop$1,
      point: centroidPoint$1,
      lineStart: centroidLineStart$1,
      lineEnd: centroidLineEnd$1,
      polygonStart: function() {
        centroidStream$1.lineStart = centroidRingStart$1;
        centroidStream$1.lineEnd = centroidRingEnd$1;
      },
      polygonEnd: function() {
        centroidStream$1.lineStart = centroidLineStart$1;
        centroidStream$1.lineEnd = centroidLineEnd$1;
      }
    };

    // Arithmetic mean of Cartesian vectors.
    function centroidPoint$1(lambda, phi) {
      lambda *= radians, phi *= radians;
      var cosPhi = cos(phi);
      centroidPointCartesian(cosPhi * cos(lambda), cosPhi * sin(lambda), sin(phi));
    }

    function centroidPointCartesian(x, y, z) {
      ++W0;
      X0$1 += (x - X0$1) / W0;
      Y0$1 += (y - Y0$1) / W0;
      Z0$1 += (z - Z0$1) / W0;
    }

    function centroidLineStart$1() {
      centroidStream$1.point = centroidLinePointFirst;
    }

    function centroidLinePointFirst(lambda, phi) {
      lambda *= radians, phi *= radians;
      var cosPhi = cos(phi);
      x0$4 = cosPhi * cos(lambda);
      y0$4 = cosPhi * sin(lambda);
      z0 = sin(phi);
      centroidStream$1.point = centroidLinePoint;
      centroidPointCartesian(x0$4, y0$4, z0);
    }

    function centroidLinePoint(lambda, phi) {
      lambda *= radians, phi *= radians;
      var cosPhi = cos(phi),
          x = cosPhi * cos(lambda),
          y = cosPhi * sin(lambda),
          z = sin(phi),
          w = atan2(sqrt((w = y0$4 * z - z0 * y) * w + (w = z0 * x - x0$4 * z) * w + (w = x0$4 * y - y0$4 * x) * w), x0$4 * x + y0$4 * y + z0 * z);
      W1 += w;
      X1$1 += w * (x0$4 + (x0$4 = x));
      Y1$1 += w * (y0$4 + (y0$4 = y));
      Z1$1 += w * (z0 + (z0 = z));
      centroidPointCartesian(x0$4, y0$4, z0);
    }

    function centroidLineEnd$1() {
      centroidStream$1.point = centroidPoint$1;
    }

    // See J. E. Brock, The Inertia Tensor for a Spherical Triangle,
    // J. Applied Mechanics 42, 239 (1975).
    function centroidRingStart$1() {
      centroidStream$1.point = centroidRingPointFirst;
    }

    function centroidRingEnd$1() {
      centroidRingPoint(lambda00, phi00);
      centroidStream$1.point = centroidPoint$1;
    }

    function centroidRingPointFirst(lambda, phi) {
      lambda00 = lambda, phi00 = phi;
      lambda *= radians, phi *= radians;
      centroidStream$1.point = centroidRingPoint;
      var cosPhi = cos(phi);
      x0$4 = cosPhi * cos(lambda);
      y0$4 = cosPhi * sin(lambda);
      z0 = sin(phi);
      centroidPointCartesian(x0$4, y0$4, z0);
    }

    function centroidRingPoint(lambda, phi) {
      lambda *= radians, phi *= radians;
      var cosPhi = cos(phi),
          x = cosPhi * cos(lambda),
          y = cosPhi * sin(lambda),
          z = sin(phi),
          cx = y0$4 * z - z0 * y,
          cy = z0 * x - x0$4 * z,
          cz = x0$4 * y - y0$4 * x,
          m = hypot(cx, cy, cz),
          w = asin(m), // line weight = angle
          v = m && -w / m; // area weight multiplier
      X2$1.add(v * cx);
      Y2$1.add(v * cy);
      Z2$1.add(v * cz);
      W1 += w;
      X1$1 += w * (x0$4 + (x0$4 = x));
      Y1$1 += w * (y0$4 + (y0$4 = y));
      Z1$1 += w * (z0 + (z0 = z));
      centroidPointCartesian(x0$4, y0$4, z0);
    }

    function geoCentroid(object) {
      W0 = W1 =
      X0$1 = Y0$1 = Z0$1 =
      X1$1 = Y1$1 = Z1$1 = 0;
      X2$1 = new Adder();
      Y2$1 = new Adder();
      Z2$1 = new Adder();
      geoStream(object, centroidStream$1);

      var x = +X2$1,
          y = +Y2$1,
          z = +Z2$1,
          m = hypot(x, y, z);

      // If the area-weighted ccentroid is undefined, fall back to length-weighted ccentroid.
      if (m < epsilon2) {
        x = X1$1, y = Y1$1, z = Z1$1;
        // If the feature has zero length, fall back to arithmetic mean of point vectors.
        if (W1 < epsilon) x = X0$1, y = Y0$1, z = Z0$1;
        m = hypot(x, y, z);
        // If the feature still has an undefined ccentroid, then return.
        if (m < epsilon2) return [NaN, NaN];
      }

      return [atan2(y, x) * degrees, asin(z / m) * degrees];
    }

    function compose(a, b) {

      function compose(x, y) {
        return x = a(x, y), b(x[0], x[1]);
      }

      if (a.invert && b.invert) compose.invert = function(x, y) {
        return x = b.invert(x, y), x && a.invert(x[0], x[1]);
      };

      return compose;
    }

    function rotationIdentity(lambda, phi) {
      return [abs(lambda) > pi ? lambda + Math.round(-lambda / tau) * tau : lambda, phi];
    }

    rotationIdentity.invert = rotationIdentity;

    function rotateRadians(deltaLambda, deltaPhi, deltaGamma) {
      return (deltaLambda %= tau) ? (deltaPhi || deltaGamma ? compose(rotationLambda(deltaLambda), rotationPhiGamma(deltaPhi, deltaGamma))
        : rotationLambda(deltaLambda))
        : (deltaPhi || deltaGamma ? rotationPhiGamma(deltaPhi, deltaGamma)
        : rotationIdentity);
    }

    function forwardRotationLambda(deltaLambda) {
      return function(lambda, phi) {
        return lambda += deltaLambda, [lambda > pi ? lambda - tau : lambda < -pi ? lambda + tau : lambda, phi];
      };
    }

    function rotationLambda(deltaLambda) {
      var rotation = forwardRotationLambda(deltaLambda);
      rotation.invert = forwardRotationLambda(-deltaLambda);
      return rotation;
    }

    function rotationPhiGamma(deltaPhi, deltaGamma) {
      var cosDeltaPhi = cos(deltaPhi),
          sinDeltaPhi = sin(deltaPhi),
          cosDeltaGamma = cos(deltaGamma),
          sinDeltaGamma = sin(deltaGamma);

      function rotation(lambda, phi) {
        var cosPhi = cos(phi),
            x = cos(lambda) * cosPhi,
            y = sin(lambda) * cosPhi,
            z = sin(phi),
            k = z * cosDeltaPhi + x * sinDeltaPhi;
        return [
          atan2(y * cosDeltaGamma - k * sinDeltaGamma, x * cosDeltaPhi - z * sinDeltaPhi),
          asin(k * cosDeltaGamma + y * sinDeltaGamma)
        ];
      }

      rotation.invert = function(lambda, phi) {
        var cosPhi = cos(phi),
            x = cos(lambda) * cosPhi,
            y = sin(lambda) * cosPhi,
            z = sin(phi),
            k = z * cosDeltaGamma - y * sinDeltaGamma;
        return [
          atan2(y * cosDeltaGamma + z * sinDeltaGamma, x * cosDeltaPhi + k * sinDeltaPhi),
          asin(k * cosDeltaPhi - x * sinDeltaPhi)
        ];
      };

      return rotation;
    }

    // Generates a circle centered at [0°, 0°], with a given radius and precision.
    function circleStream(stream, radius, delta, direction, t0, t1) {
      if (!delta) return;
      var cosRadius = cos(radius),
          sinRadius = sin(radius),
          step = direction * delta;
      if (t0 == null) {
        t0 = radius + direction * tau;
        t1 = radius - step / 2;
      } else {
        t0 = circleRadius(cosRadius, t0);
        t1 = circleRadius(cosRadius, t1);
        if (direction > 0 ? t0 < t1 : t0 > t1) t0 += direction * tau;
      }
      for (var point, t = t0; direction > 0 ? t > t1 : t < t1; t -= step) {
        point = spherical([cosRadius, -sinRadius * cos(t), -sinRadius * sin(t)]);
        stream.point(point[0], point[1]);
      }
    }

    // Returns the signed angle of a cartesian point relative to [cosRadius, 0, 0].
    function circleRadius(cosRadius, point) {
      point = cartesian(point), point[0] -= cosRadius;
      cartesianNormalizeInPlace(point);
      var radius = acos(-point[1]);
      return ((-point[2] < 0 ? -radius : radius) + tau - epsilon) % tau;
    }

    function clipBuffer() {
      var lines = [],
          line;
      return {
        point: function(x, y, m) {
          line.push([x, y, m]);
        },
        lineStart: function() {
          lines.push(line = []);
        },
        lineEnd: noop$1,
        rejoin: function() {
          if (lines.length > 1) lines.push(lines.pop().concat(lines.shift()));
        },
        result: function() {
          var result = lines;
          lines = [];
          line = null;
          return result;
        }
      };
    }

    function pointEqual(a, b) {
      return abs(a[0] - b[0]) < epsilon && abs(a[1] - b[1]) < epsilon;
    }

    function Intersection(point, points, other, entry) {
      this.x = point;
      this.z = points;
      this.o = other; // another intersection
      this.e = entry; // is an entry?
      this.v = false; // visited
      this.n = this.p = null; // next & previous
    }

    // A generalized polygon clipping algorithm: given a polygon that has been cut
    // into its visible line segments, and rejoins the segments by interpolating
    // along the clip edge.
    function clipRejoin(segments, compareIntersection, startInside, interpolate, stream) {
      var subject = [],
          clip = [],
          i,
          n;

      segments.forEach(function(segment) {
        if ((n = segment.length - 1) <= 0) return;
        var n, p0 = segment[0], p1 = segment[n], x;

        if (pointEqual(p0, p1)) {
          if (!p0[2] && !p1[2]) {
            stream.lineStart();
            for (i = 0; i < n; ++i) stream.point((p0 = segment[i])[0], p0[1]);
            stream.lineEnd();
            return;
          }
          // handle degenerate cases by moving the point
          p1[0] += 2 * epsilon;
        }

        subject.push(x = new Intersection(p0, segment, null, true));
        clip.push(x.o = new Intersection(p0, null, x, false));
        subject.push(x = new Intersection(p1, segment, null, false));
        clip.push(x.o = new Intersection(p1, null, x, true));
      });

      if (!subject.length) return;

      clip.sort(compareIntersection);
      link(subject);
      link(clip);

      for (i = 0, n = clip.length; i < n; ++i) {
        clip[i].e = startInside = !startInside;
      }

      var start = subject[0],
          points,
          point;

      while (1) {
        // Find first unvisited intersection.
        var current = start,
            isSubject = true;
        while (current.v) if ((current = current.n) === start) return;
        points = current.z;
        stream.lineStart();
        do {
          current.v = current.o.v = true;
          if (current.e) {
            if (isSubject) {
              for (i = 0, n = points.length; i < n; ++i) stream.point((point = points[i])[0], point[1]);
            } else {
              interpolate(current.x, current.n.x, 1, stream);
            }
            current = current.n;
          } else {
            if (isSubject) {
              points = current.p.z;
              for (i = points.length - 1; i >= 0; --i) stream.point((point = points[i])[0], point[1]);
            } else {
              interpolate(current.x, current.p.x, -1, stream);
            }
            current = current.p;
          }
          current = current.o;
          points = current.z;
          isSubject = !isSubject;
        } while (!current.v);
        stream.lineEnd();
      }
    }

    function link(array) {
      if (!(n = array.length)) return;
      var n,
          i = 0,
          a = array[0],
          b;
      while (++i < n) {
        a.n = b = array[i];
        b.p = a;
        a = b;
      }
      a.n = b = array[0];
      b.p = a;
    }

    function longitude(point) {
      if (abs(point[0]) <= pi)
        return point[0];
      else
        return sign(point[0]) * ((abs(point[0]) + pi) % tau - pi);
    }

    function polygonContains(polygon, point) {
      var lambda = longitude(point),
          phi = point[1],
          sinPhi = sin(phi),
          normal = [sin(lambda), -cos(lambda), 0],
          angle = 0,
          winding = 0;

      var sum = new Adder();

      if (sinPhi === 1) phi = halfPi + epsilon;
      else if (sinPhi === -1) phi = -halfPi - epsilon;

      for (var i = 0, n = polygon.length; i < n; ++i) {
        if (!(m = (ring = polygon[i]).length)) continue;
        var ring,
            m,
            point0 = ring[m - 1],
            lambda0 = longitude(point0),
            phi0 = point0[1] / 2 + quarterPi,
            sinPhi0 = sin(phi0),
            cosPhi0 = cos(phi0);

        for (var j = 0; j < m; ++j, lambda0 = lambda1, sinPhi0 = sinPhi1, cosPhi0 = cosPhi1, point0 = point1) {
          var point1 = ring[j],
              lambda1 = longitude(point1),
              phi1 = point1[1] / 2 + quarterPi,
              sinPhi1 = sin(phi1),
              cosPhi1 = cos(phi1),
              delta = lambda1 - lambda0,
              sign = delta >= 0 ? 1 : -1,
              absDelta = sign * delta,
              antimeridian = absDelta > pi,
              k = sinPhi0 * sinPhi1;

          sum.add(atan2(k * sign * sin(absDelta), cosPhi0 * cosPhi1 + k * cos(absDelta)));
          angle += antimeridian ? delta + sign * tau : delta;

          // Are the longitudes either side of the point’s meridian (lambda),
          // and are the latitudes smaller than the parallel (phi)?
          if (antimeridian ^ lambda0 >= lambda ^ lambda1 >= lambda) {
            var arc = cartesianCross(cartesian(point0), cartesian(point1));
            cartesianNormalizeInPlace(arc);
            var intersection = cartesianCross(normal, arc);
            cartesianNormalizeInPlace(intersection);
            var phiArc = (antimeridian ^ delta >= 0 ? -1 : 1) * asin(intersection[2]);
            if (phi > phiArc || phi === phiArc && (arc[0] || arc[1])) {
              winding += antimeridian ^ delta >= 0 ? 1 : -1;
            }
          }
        }
      }

      // First, determine whether the South pole is inside or outside:
      //
      // It is inside if:
      // * the polygon winds around it in a clockwise direction.
      // * the polygon does not (cumulatively) wind around it, but has a negative
      //   (counter-clockwise) area.
      //
      // Second, count the (signed) number of times a segment crosses a lambda
      // from the point to the South pole.  If it is zero, then the point is the
      // same side as the South pole.

      return (angle < -epsilon || angle < epsilon && sum < -epsilon2) ^ (winding & 1);
    }

    function clip(pointVisible, clipLine, interpolate, start) {
      return function(sink) {
        var line = clipLine(sink),
            ringBuffer = clipBuffer(),
            ringSink = clipLine(ringBuffer),
            polygonStarted = false,
            polygon,
            segments,
            ring;

        var clip = {
          point: point,
          lineStart: lineStart,
          lineEnd: lineEnd,
          polygonStart: function() {
            clip.point = pointRing;
            clip.lineStart = ringStart;
            clip.lineEnd = ringEnd;
            segments = [];
            polygon = [];
          },
          polygonEnd: function() {
            clip.point = point;
            clip.lineStart = lineStart;
            clip.lineEnd = lineEnd;
            segments = merge(segments);
            var startInside = polygonContains(polygon, start);
            if (segments.length) {
              if (!polygonStarted) sink.polygonStart(), polygonStarted = true;
              clipRejoin(segments, compareIntersection, startInside, interpolate, sink);
            } else if (startInside) {
              if (!polygonStarted) sink.polygonStart(), polygonStarted = true;
              sink.lineStart();
              interpolate(null, null, 1, sink);
              sink.lineEnd();
            }
            if (polygonStarted) sink.polygonEnd(), polygonStarted = false;
            segments = polygon = null;
          },
          sphere: function() {
            sink.polygonStart();
            sink.lineStart();
            interpolate(null, null, 1, sink);
            sink.lineEnd();
            sink.polygonEnd();
          }
        };

        function point(lambda, phi) {
          if (pointVisible(lambda, phi)) sink.point(lambda, phi);
        }

        function pointLine(lambda, phi) {
          line.point(lambda, phi);
        }

        function lineStart() {
          clip.point = pointLine;
          line.lineStart();
        }

        function lineEnd() {
          clip.point = point;
          line.lineEnd();
        }

        function pointRing(lambda, phi) {
          ring.push([lambda, phi]);
          ringSink.point(lambda, phi);
        }

        function ringStart() {
          ringSink.lineStart();
          ring = [];
        }

        function ringEnd() {
          pointRing(ring[0][0], ring[0][1]);
          ringSink.lineEnd();

          var clean = ringSink.clean(),
              ringSegments = ringBuffer.result(),
              i, n = ringSegments.length, m,
              segment,
              point;

          ring.pop();
          polygon.push(ring);
          ring = null;

          if (!n) return;

          // No intersections.
          if (clean & 1) {
            segment = ringSegments[0];
            if ((m = segment.length - 1) > 0) {
              if (!polygonStarted) sink.polygonStart(), polygonStarted = true;
              sink.lineStart();
              for (i = 0; i < m; ++i) sink.point((point = segment[i])[0], point[1]);
              sink.lineEnd();
            }
            return;
          }

          // Rejoin connected segments.
          // TODO reuse ringBuffer.rejoin()?
          if (n > 1 && clean & 2) ringSegments.push(ringSegments.pop().concat(ringSegments.shift()));

          segments.push(ringSegments.filter(validSegment));
        }

        return clip;
      };
    }

    function validSegment(segment) {
      return segment.length > 1;
    }

    // Intersections are sorted along the clip edge. For both antimeridian cutting
    // and circle clipping, the same comparison is used.
    function compareIntersection(a, b) {
      return ((a = a.x)[0] < 0 ? a[1] - halfPi - epsilon : halfPi - a[1])
           - ((b = b.x)[0] < 0 ? b[1] - halfPi - epsilon : halfPi - b[1]);
    }

    var clipAntimeridian = clip(
      function() { return true; },
      clipAntimeridianLine,
      clipAntimeridianInterpolate,
      [-pi, -halfPi]
    );

    // Takes a line and cuts into visible segments. Return values: 0 - there were
    // intersections or the line was empty; 1 - no intersections; 2 - there were
    // intersections, and the first and last segments should be rejoined.
    function clipAntimeridianLine(stream) {
      var lambda0 = NaN,
          phi0 = NaN,
          sign0 = NaN,
          clean; // no intersections

      return {
        lineStart: function() {
          stream.lineStart();
          clean = 1;
        },
        point: function(lambda1, phi1) {
          var sign1 = lambda1 > 0 ? pi : -pi,
              delta = abs(lambda1 - lambda0);
          if (abs(delta - pi) < epsilon) { // line crosses a pole
            stream.point(lambda0, phi0 = (phi0 + phi1) / 2 > 0 ? halfPi : -halfPi);
            stream.point(sign0, phi0);
            stream.lineEnd();
            stream.lineStart();
            stream.point(sign1, phi0);
            stream.point(lambda1, phi0);
            clean = 0;
          } else if (sign0 !== sign1 && delta >= pi) { // line crosses antimeridian
            if (abs(lambda0 - sign0) < epsilon) lambda0 -= sign0 * epsilon; // handle degeneracies
            if (abs(lambda1 - sign1) < epsilon) lambda1 -= sign1 * epsilon;
            phi0 = clipAntimeridianIntersect(lambda0, phi0, lambda1, phi1);
            stream.point(sign0, phi0);
            stream.lineEnd();
            stream.lineStart();
            stream.point(sign1, phi0);
            clean = 0;
          }
          stream.point(lambda0 = lambda1, phi0 = phi1);
          sign0 = sign1;
        },
        lineEnd: function() {
          stream.lineEnd();
          lambda0 = phi0 = NaN;
        },
        clean: function() {
          return 2 - clean; // if intersections, rejoin first and last segments
        }
      };
    }

    function clipAntimeridianIntersect(lambda0, phi0, lambda1, phi1) {
      var cosPhi0,
          cosPhi1,
          sinLambda0Lambda1 = sin(lambda0 - lambda1);
      return abs(sinLambda0Lambda1) > epsilon
          ? atan((sin(phi0) * (cosPhi1 = cos(phi1)) * sin(lambda1)
              - sin(phi1) * (cosPhi0 = cos(phi0)) * sin(lambda0))
              / (cosPhi0 * cosPhi1 * sinLambda0Lambda1))
          : (phi0 + phi1) / 2;
    }

    function clipAntimeridianInterpolate(from, to, direction, stream) {
      var phi;
      if (from == null) {
        phi = direction * halfPi;
        stream.point(-pi, phi);
        stream.point(0, phi);
        stream.point(pi, phi);
        stream.point(pi, 0);
        stream.point(pi, -phi);
        stream.point(0, -phi);
        stream.point(-pi, -phi);
        stream.point(-pi, 0);
        stream.point(-pi, phi);
      } else if (abs(from[0] - to[0]) > epsilon) {
        var lambda = from[0] < to[0] ? pi : -pi;
        phi = direction * lambda / 2;
        stream.point(-lambda, phi);
        stream.point(0, phi);
        stream.point(lambda, phi);
      } else {
        stream.point(to[0], to[1]);
      }
    }

    function clipCircle(radius) {
      var cr = cos(radius),
          delta = 6 * radians,
          smallRadius = cr > 0,
          notHemisphere = abs(cr) > epsilon; // TODO optimise for this common case

      function interpolate(from, to, direction, stream) {
        circleStream(stream, radius, delta, direction, from, to);
      }

      function visible(lambda, phi) {
        return cos(lambda) * cos(phi) > cr;
      }

      // Takes a line and cuts into visible segments. Return values used for polygon
      // clipping: 0 - there were intersections or the line was empty; 1 - no
      // intersections 2 - there were intersections, and the first and last segments
      // should be rejoined.
      function clipLine(stream) {
        var point0, // previous point
            c0, // code for previous point
            v0, // visibility of previous point
            v00, // visibility of first point
            clean; // no intersections
        return {
          lineStart: function() {
            v00 = v0 = false;
            clean = 1;
          },
          point: function(lambda, phi) {
            var point1 = [lambda, phi],
                point2,
                v = visible(lambda, phi),
                c = smallRadius
                  ? v ? 0 : code(lambda, phi)
                  : v ? code(lambda + (lambda < 0 ? pi : -pi), phi) : 0;
            if (!point0 && (v00 = v0 = v)) stream.lineStart();
            if (v !== v0) {
              point2 = intersect(point0, point1);
              if (!point2 || pointEqual(point0, point2) || pointEqual(point1, point2))
                point1[2] = 1;
            }
            if (v !== v0) {
              clean = 0;
              if (v) {
                // outside going in
                stream.lineStart();
                point2 = intersect(point1, point0);
                stream.point(point2[0], point2[1]);
              } else {
                // inside going out
                point2 = intersect(point0, point1);
                stream.point(point2[0], point2[1], 2);
                stream.lineEnd();
              }
              point0 = point2;
            } else if (notHemisphere && point0 && smallRadius ^ v) {
              var t;
              // If the codes for two points are different, or are both zero,
              // and there this segment intersects with the small circle.
              if (!(c & c0) && (t = intersect(point1, point0, true))) {
                clean = 0;
                if (smallRadius) {
                  stream.lineStart();
                  stream.point(t[0][0], t[0][1]);
                  stream.point(t[1][0], t[1][1]);
                  stream.lineEnd();
                } else {
                  stream.point(t[1][0], t[1][1]);
                  stream.lineEnd();
                  stream.lineStart();
                  stream.point(t[0][0], t[0][1], 3);
                }
              }
            }
            if (v && (!point0 || !pointEqual(point0, point1))) {
              stream.point(point1[0], point1[1]);
            }
            point0 = point1, v0 = v, c0 = c;
          },
          lineEnd: function() {
            if (v0) stream.lineEnd();
            point0 = null;
          },
          // Rejoin first and last segments if there were intersections and the first
          // and last points were visible.
          clean: function() {
            return clean | ((v00 && v0) << 1);
          }
        };
      }

      // Intersects the great circle between a and b with the clip circle.
      function intersect(a, b, two) {
        var pa = cartesian(a),
            pb = cartesian(b);

        // We have two planes, n1.p = d1 and n2.p = d2.
        // Find intersection line p(t) = c1 n1 + c2 n2 + t (n1 ⨯ n2).
        var n1 = [1, 0, 0], // normal
            n2 = cartesianCross(pa, pb),
            n2n2 = cartesianDot(n2, n2),
            n1n2 = n2[0], // cartesianDot(n1, n2),
            determinant = n2n2 - n1n2 * n1n2;

        // Two polar points.
        if (!determinant) return !two && a;

        var c1 =  cr * n2n2 / determinant,
            c2 = -cr * n1n2 / determinant,
            n1xn2 = cartesianCross(n1, n2),
            A = cartesianScale(n1, c1),
            B = cartesianScale(n2, c2);
        cartesianAddInPlace(A, B);

        // Solve |p(t)|^2 = 1.
        var u = n1xn2,
            w = cartesianDot(A, u),
            uu = cartesianDot(u, u),
            t2 = w * w - uu * (cartesianDot(A, A) - 1);

        if (t2 < 0) return;

        var t = sqrt(t2),
            q = cartesianScale(u, (-w - t) / uu);
        cartesianAddInPlace(q, A);
        q = spherical(q);

        if (!two) return q;

        // Two intersection points.
        var lambda0 = a[0],
            lambda1 = b[0],
            phi0 = a[1],
            phi1 = b[1],
            z;

        if (lambda1 < lambda0) z = lambda0, lambda0 = lambda1, lambda1 = z;

        var delta = lambda1 - lambda0,
            polar = abs(delta - pi) < epsilon,
            meridian = polar || delta < epsilon;

        if (!polar && phi1 < phi0) z = phi0, phi0 = phi1, phi1 = z;

        // Check that the first point is between a and b.
        if (meridian
            ? polar
              ? phi0 + phi1 > 0 ^ q[1] < (abs(q[0] - lambda0) < epsilon ? phi0 : phi1)
              : phi0 <= q[1] && q[1] <= phi1
            : delta > pi ^ (lambda0 <= q[0] && q[0] <= lambda1)) {
          var q1 = cartesianScale(u, (-w + t) / uu);
          cartesianAddInPlace(q1, A);
          return [q, spherical(q1)];
        }
      }

      // Generates a 4-bit vector representing the location of a point relative to
      // the small circle's bounding box.
      function code(lambda, phi) {
        var r = smallRadius ? radius : pi - radius,
            code = 0;
        if (lambda < -r) code |= 1; // left
        else if (lambda > r) code |= 2; // right
        if (phi < -r) code |= 4; // below
        else if (phi > r) code |= 8; // above
        return code;
      }

      return clip(visible, clipLine, interpolate, smallRadius ? [0, -radius] : [-pi, radius - pi]);
    }

    function clipLine(a, b, x0, y0, x1, y1) {
      var ax = a[0],
          ay = a[1],
          bx = b[0],
          by = b[1],
          t0 = 0,
          t1 = 1,
          dx = bx - ax,
          dy = by - ay,
          r;

      r = x0 - ax;
      if (!dx && r > 0) return;
      r /= dx;
      if (dx < 0) {
        if (r < t0) return;
        if (r < t1) t1 = r;
      } else if (dx > 0) {
        if (r > t1) return;
        if (r > t0) t0 = r;
      }

      r = x1 - ax;
      if (!dx && r < 0) return;
      r /= dx;
      if (dx < 0) {
        if (r > t1) return;
        if (r > t0) t0 = r;
      } else if (dx > 0) {
        if (r < t0) return;
        if (r < t1) t1 = r;
      }

      r = y0 - ay;
      if (!dy && r > 0) return;
      r /= dy;
      if (dy < 0) {
        if (r < t0) return;
        if (r < t1) t1 = r;
      } else if (dy > 0) {
        if (r > t1) return;
        if (r > t0) t0 = r;
      }

      r = y1 - ay;
      if (!dy && r < 0) return;
      r /= dy;
      if (dy < 0) {
        if (r > t1) return;
        if (r > t0) t0 = r;
      } else if (dy > 0) {
        if (r < t0) return;
        if (r < t1) t1 = r;
      }

      if (t0 > 0) a[0] = ax + t0 * dx, a[1] = ay + t0 * dy;
      if (t1 < 1) b[0] = ax + t1 * dx, b[1] = ay + t1 * dy;
      return true;
    }

    var clipMax = 1e9, clipMin = -clipMax;

    // TODO Use d3-polygon’s polygonContains here for the ring check?
    // TODO Eliminate duplicate buffering in clipBuffer and polygon.push?

    function clipRectangle(x0, y0, x1, y1) {

      function visible(x, y) {
        return x0 <= x && x <= x1 && y0 <= y && y <= y1;
      }

      function interpolate(from, to, direction, stream) {
        var a = 0, a1 = 0;
        if (from == null
            || (a = corner(from, direction)) !== (a1 = corner(to, direction))
            || comparePoint(from, to) < 0 ^ direction > 0) {
          do stream.point(a === 0 || a === 3 ? x0 : x1, a > 1 ? y1 : y0);
          while ((a = (a + direction + 4) % 4) !== a1);
        } else {
          stream.point(to[0], to[1]);
        }
      }

      function corner(p, direction) {
        return abs(p[0] - x0) < epsilon ? direction > 0 ? 0 : 3
            : abs(p[0] - x1) < epsilon ? direction > 0 ? 2 : 1
            : abs(p[1] - y0) < epsilon ? direction > 0 ? 1 : 0
            : direction > 0 ? 3 : 2; // abs(p[1] - y1) < epsilon
      }

      function compareIntersection(a, b) {
        return comparePoint(a.x, b.x);
      }

      function comparePoint(a, b) {
        var ca = corner(a, 1),
            cb = corner(b, 1);
        return ca !== cb ? ca - cb
            : ca === 0 ? b[1] - a[1]
            : ca === 1 ? a[0] - b[0]
            : ca === 2 ? a[1] - b[1]
            : b[0] - a[0];
      }

      return function(stream) {
        var activeStream = stream,
            bufferStream = clipBuffer(),
            segments,
            polygon,
            ring,
            x__, y__, v__, // first point
            x_, y_, v_, // previous point
            first,
            clean;

        var clipStream = {
          point: point,
          lineStart: lineStart,
          lineEnd: lineEnd,
          polygonStart: polygonStart,
          polygonEnd: polygonEnd
        };

        function point(x, y) {
          if (visible(x, y)) activeStream.point(x, y);
        }

        function polygonInside() {
          var winding = 0;

          for (var i = 0, n = polygon.length; i < n; ++i) {
            for (var ring = polygon[i], j = 1, m = ring.length, point = ring[0], a0, a1, b0 = point[0], b1 = point[1]; j < m; ++j) {
              a0 = b0, a1 = b1, point = ring[j], b0 = point[0], b1 = point[1];
              if (a1 <= y1) { if (b1 > y1 && (b0 - a0) * (y1 - a1) > (b1 - a1) * (x0 - a0)) ++winding; }
              else { if (b1 <= y1 && (b0 - a0) * (y1 - a1) < (b1 - a1) * (x0 - a0)) --winding; }
            }
          }

          return winding;
        }

        // Buffer geometry within a polygon and then clip it en masse.
        function polygonStart() {
          activeStream = bufferStream, segments = [], polygon = [], clean = true;
        }

        function polygonEnd() {
          var startInside = polygonInside(),
              cleanInside = clean && startInside,
              visible = (segments = merge(segments)).length;
          if (cleanInside || visible) {
            stream.polygonStart();
            if (cleanInside) {
              stream.lineStart();
              interpolate(null, null, 1, stream);
              stream.lineEnd();
            }
            if (visible) {
              clipRejoin(segments, compareIntersection, startInside, interpolate, stream);
            }
            stream.polygonEnd();
          }
          activeStream = stream, segments = polygon = ring = null;
        }

        function lineStart() {
          clipStream.point = linePoint;
          if (polygon) polygon.push(ring = []);
          first = true;
          v_ = false;
          x_ = y_ = NaN;
        }

        // TODO rather than special-case polygons, simply handle them separately.
        // Ideally, coincident intersection points should be jittered to avoid
        // clipping issues.
        function lineEnd() {
          if (segments) {
            linePoint(x__, y__);
            if (v__ && v_) bufferStream.rejoin();
            segments.push(bufferStream.result());
          }
          clipStream.point = point;
          if (v_) activeStream.lineEnd();
        }

        function linePoint(x, y) {
          var v = visible(x, y);
          if (polygon) ring.push([x, y]);
          if (first) {
            x__ = x, y__ = y, v__ = v;
            first = false;
            if (v) {
              activeStream.lineStart();
              activeStream.point(x, y);
            }
          } else {
            if (v && v_) activeStream.point(x, y);
            else {
              var a = [x_ = Math.max(clipMin, Math.min(clipMax, x_)), y_ = Math.max(clipMin, Math.min(clipMax, y_))],
                  b = [x = Math.max(clipMin, Math.min(clipMax, x)), y = Math.max(clipMin, Math.min(clipMax, y))];
              if (clipLine(a, b, x0, y0, x1, y1)) {
                if (!v_) {
                  activeStream.lineStart();
                  activeStream.point(a[0], a[1]);
                }
                activeStream.point(b[0], b[1]);
                if (!v) activeStream.lineEnd();
                clean = false;
              } else if (v) {
                activeStream.lineStart();
                activeStream.point(x, y);
                clean = false;
              }
            }
          }
          x_ = x, y_ = y, v_ = v;
        }

        return clipStream;
      };
    }

    var identity = x => x;

    var areaSum = new Adder(),
        areaRingSum = new Adder(),
        x00$2,
        y00$2,
        x0$3,
        y0$3;

    var areaStream = {
      point: noop$1,
      lineStart: noop$1,
      lineEnd: noop$1,
      polygonStart: function() {
        areaStream.lineStart = areaRingStart;
        areaStream.lineEnd = areaRingEnd;
      },
      polygonEnd: function() {
        areaStream.lineStart = areaStream.lineEnd = areaStream.point = noop$1;
        areaSum.add(abs(areaRingSum));
        areaRingSum = new Adder();
      },
      result: function() {
        var area = areaSum / 2;
        areaSum = new Adder();
        return area;
      }
    };

    function areaRingStart() {
      areaStream.point = areaPointFirst;
    }

    function areaPointFirst(x, y) {
      areaStream.point = areaPoint;
      x00$2 = x0$3 = x, y00$2 = y0$3 = y;
    }

    function areaPoint(x, y) {
      areaRingSum.add(y0$3 * x - x0$3 * y);
      x0$3 = x, y0$3 = y;
    }

    function areaRingEnd() {
      areaPoint(x00$2, y00$2);
    }

    var x0$2 = Infinity,
        y0$2 = x0$2,
        x1 = -x0$2,
        y1 = x1;

    var boundsStream = {
      point: boundsPoint,
      lineStart: noop$1,
      lineEnd: noop$1,
      polygonStart: noop$1,
      polygonEnd: noop$1,
      result: function() {
        var bounds = [[x0$2, y0$2], [x1, y1]];
        x1 = y1 = -(y0$2 = x0$2 = Infinity);
        return bounds;
      }
    };

    function boundsPoint(x, y) {
      if (x < x0$2) x0$2 = x;
      if (x > x1) x1 = x;
      if (y < y0$2) y0$2 = y;
      if (y > y1) y1 = y;
    }

    // TODO Enforce positive area for exterior, negative area for interior?

    var X0 = 0,
        Y0 = 0,
        Z0 = 0,
        X1 = 0,
        Y1 = 0,
        Z1 = 0,
        X2 = 0,
        Y2 = 0,
        Z2 = 0,
        x00$1,
        y00$1,
        x0$1,
        y0$1;

    var centroidStream = {
      point: centroidPoint,
      lineStart: centroidLineStart,
      lineEnd: centroidLineEnd,
      polygonStart: function() {
        centroidStream.lineStart = centroidRingStart;
        centroidStream.lineEnd = centroidRingEnd;
      },
      polygonEnd: function() {
        centroidStream.point = centroidPoint;
        centroidStream.lineStart = centroidLineStart;
        centroidStream.lineEnd = centroidLineEnd;
      },
      result: function() {
        var centroid = Z2 ? [X2 / Z2, Y2 / Z2]
            : Z1 ? [X1 / Z1, Y1 / Z1]
            : Z0 ? [X0 / Z0, Y0 / Z0]
            : [NaN, NaN];
        X0 = Y0 = Z0 =
        X1 = Y1 = Z1 =
        X2 = Y2 = Z2 = 0;
        return centroid;
      }
    };

    function centroidPoint(x, y) {
      X0 += x;
      Y0 += y;
      ++Z0;
    }

    function centroidLineStart() {
      centroidStream.point = centroidPointFirstLine;
    }

    function centroidPointFirstLine(x, y) {
      centroidStream.point = centroidPointLine;
      centroidPoint(x0$1 = x, y0$1 = y);
    }

    function centroidPointLine(x, y) {
      var dx = x - x0$1, dy = y - y0$1, z = sqrt(dx * dx + dy * dy);
      X1 += z * (x0$1 + x) / 2;
      Y1 += z * (y0$1 + y) / 2;
      Z1 += z;
      centroidPoint(x0$1 = x, y0$1 = y);
    }

    function centroidLineEnd() {
      centroidStream.point = centroidPoint;
    }

    function centroidRingStart() {
      centroidStream.point = centroidPointFirstRing;
    }

    function centroidRingEnd() {
      centroidPointRing(x00$1, y00$1);
    }

    function centroidPointFirstRing(x, y) {
      centroidStream.point = centroidPointRing;
      centroidPoint(x00$1 = x0$1 = x, y00$1 = y0$1 = y);
    }

    function centroidPointRing(x, y) {
      var dx = x - x0$1,
          dy = y - y0$1,
          z = sqrt(dx * dx + dy * dy);

      X1 += z * (x0$1 + x) / 2;
      Y1 += z * (y0$1 + y) / 2;
      Z1 += z;

      z = y0$1 * x - x0$1 * y;
      X2 += z * (x0$1 + x);
      Y2 += z * (y0$1 + y);
      Z2 += z * 3;
      centroidPoint(x0$1 = x, y0$1 = y);
    }

    function PathContext(context) {
      this._context = context;
    }

    PathContext.prototype = {
      _radius: 4.5,
      pointRadius: function(_) {
        return this._radius = _, this;
      },
      polygonStart: function() {
        this._line = 0;
      },
      polygonEnd: function() {
        this._line = NaN;
      },
      lineStart: function() {
        this._point = 0;
      },
      lineEnd: function() {
        if (this._line === 0) this._context.closePath();
        this._point = NaN;
      },
      point: function(x, y) {
        switch (this._point) {
          case 0: {
            this._context.moveTo(x, y);
            this._point = 1;
            break;
          }
          case 1: {
            this._context.lineTo(x, y);
            break;
          }
          default: {
            this._context.moveTo(x + this._radius, y);
            this._context.arc(x, y, this._radius, 0, tau);
            break;
          }
        }
      },
      result: noop$1
    };

    var lengthSum = new Adder(),
        lengthRing,
        x00,
        y00,
        x0,
        y0;

    var lengthStream = {
      point: noop$1,
      lineStart: function() {
        lengthStream.point = lengthPointFirst;
      },
      lineEnd: function() {
        if (lengthRing) lengthPoint(x00, y00);
        lengthStream.point = noop$1;
      },
      polygonStart: function() {
        lengthRing = true;
      },
      polygonEnd: function() {
        lengthRing = null;
      },
      result: function() {
        var length = +lengthSum;
        lengthSum = new Adder();
        return length;
      }
    };

    function lengthPointFirst(x, y) {
      lengthStream.point = lengthPoint;
      x00 = x0 = x, y00 = y0 = y;
    }

    function lengthPoint(x, y) {
      x0 -= x, y0 -= y;
      lengthSum.add(sqrt(x0 * x0 + y0 * y0));
      x0 = x, y0 = y;
    }

    function PathString() {
      this._string = [];
    }

    PathString.prototype = {
      _radius: 4.5,
      _circle: circle(4.5),
      pointRadius: function(_) {
        if ((_ = +_) !== this._radius) this._radius = _, this._circle = null;
        return this;
      },
      polygonStart: function() {
        this._line = 0;
      },
      polygonEnd: function() {
        this._line = NaN;
      },
      lineStart: function() {
        this._point = 0;
      },
      lineEnd: function() {
        if (this._line === 0) this._string.push("Z");
        this._point = NaN;
      },
      point: function(x, y) {
        switch (this._point) {
          case 0: {
            this._string.push("M", x, ",", y);
            this._point = 1;
            break;
          }
          case 1: {
            this._string.push("L", x, ",", y);
            break;
          }
          default: {
            if (this._circle == null) this._circle = circle(this._radius);
            this._string.push("M", x, ",", y, this._circle);
            break;
          }
        }
      },
      result: function() {
        if (this._string.length) {
          var result = this._string.join("");
          this._string = [];
          return result;
        } else {
          return null;
        }
      }
    };

    function circle(radius) {
      return "m0," + radius
          + "a" + radius + "," + radius + " 0 1,1 0," + -2 * radius
          + "a" + radius + "," + radius + " 0 1,1 0," + 2 * radius
          + "z";
    }

    function geoPath(projection, context) {
      var pointRadius = 4.5,
          projectionStream,
          contextStream;

      function path(object) {
        if (object) {
          if (typeof pointRadius === "function") contextStream.pointRadius(+pointRadius.apply(this, arguments));
          geoStream(object, projectionStream(contextStream));
        }
        return contextStream.result();
      }

      path.area = function(object) {
        geoStream(object, projectionStream(areaStream));
        return areaStream.result();
      };

      path.measure = function(object) {
        geoStream(object, projectionStream(lengthStream));
        return lengthStream.result();
      };

      path.bounds = function(object) {
        geoStream(object, projectionStream(boundsStream));
        return boundsStream.result();
      };

      path.centroid = function(object) {
        geoStream(object, projectionStream(centroidStream));
        return centroidStream.result();
      };

      path.projection = function(_) {
        return arguments.length ? (projectionStream = _ == null ? (projection = null, identity) : (projection = _).stream, path) : projection;
      };

      path.context = function(_) {
        if (!arguments.length) return context;
        contextStream = _ == null ? (context = null, new PathString) : new PathContext(context = _);
        if (typeof pointRadius !== "function") contextStream.pointRadius(pointRadius);
        return path;
      };

      path.pointRadius = function(_) {
        if (!arguments.length) return pointRadius;
        pointRadius = typeof _ === "function" ? _ : (contextStream.pointRadius(+_), +_);
        return path;
      };

      return path.projection(projection).context(context);
    }

    function transformer(methods) {
      return function(stream) {
        var s = new TransformStream;
        for (var key in methods) s[key] = methods[key];
        s.stream = stream;
        return s;
      };
    }

    function TransformStream() {}

    TransformStream.prototype = {
      constructor: TransformStream,
      point: function(x, y) { this.stream.point(x, y); },
      sphere: function() { this.stream.sphere(); },
      lineStart: function() { this.stream.lineStart(); },
      lineEnd: function() { this.stream.lineEnd(); },
      polygonStart: function() { this.stream.polygonStart(); },
      polygonEnd: function() { this.stream.polygonEnd(); }
    };

    function fit(projection, fitBounds, object) {
      var clip = projection.clipExtent && projection.clipExtent();
      projection.scale(150).translate([0, 0]);
      if (clip != null) projection.clipExtent(null);
      geoStream(object, projection.stream(boundsStream));
      fitBounds(boundsStream.result());
      if (clip != null) projection.clipExtent(clip);
      return projection;
    }

    function fitExtent(projection, extent, object) {
      return fit(projection, function(b) {
        var w = extent[1][0] - extent[0][0],
            h = extent[1][1] - extent[0][1],
            k = Math.min(w / (b[1][0] - b[0][0]), h / (b[1][1] - b[0][1])),
            x = +extent[0][0] + (w - k * (b[1][0] + b[0][0])) / 2,
            y = +extent[0][1] + (h - k * (b[1][1] + b[0][1])) / 2;
        projection.scale(150 * k).translate([x, y]);
      }, object);
    }

    function fitSize(projection, size, object) {
      return fitExtent(projection, [[0, 0], size], object);
    }

    function fitWidth(projection, width, object) {
      return fit(projection, function(b) {
        var w = +width,
            k = w / (b[1][0] - b[0][0]),
            x = (w - k * (b[1][0] + b[0][0])) / 2,
            y = -k * b[0][1];
        projection.scale(150 * k).translate([x, y]);
      }, object);
    }

    function fitHeight(projection, height, object) {
      return fit(projection, function(b) {
        var h = +height,
            k = h / (b[1][1] - b[0][1]),
            x = -k * b[0][0],
            y = (h - k * (b[1][1] + b[0][1])) / 2;
        projection.scale(150 * k).translate([x, y]);
      }, object);
    }

    var maxDepth = 16, // maximum depth of subdivision
        cosMinDistance = cos(30 * radians); // cos(minimum angular distance)

    function resample(project, delta2) {
      return +delta2 ? resample$1(project, delta2) : resampleNone(project);
    }

    function resampleNone(project) {
      return transformer({
        point: function(x, y) {
          x = project(x, y);
          this.stream.point(x[0], x[1]);
        }
      });
    }

    function resample$1(project, delta2) {

      function resampleLineTo(x0, y0, lambda0, a0, b0, c0, x1, y1, lambda1, a1, b1, c1, depth, stream) {
        var dx = x1 - x0,
            dy = y1 - y0,
            d2 = dx * dx + dy * dy;
        if (d2 > 4 * delta2 && depth--) {
          var a = a0 + a1,
              b = b0 + b1,
              c = c0 + c1,
              m = sqrt(a * a + b * b + c * c),
              phi2 = asin(c /= m),
              lambda2 = abs(abs(c) - 1) < epsilon || abs(lambda0 - lambda1) < epsilon ? (lambda0 + lambda1) / 2 : atan2(b, a),
              p = project(lambda2, phi2),
              x2 = p[0],
              y2 = p[1],
              dx2 = x2 - x0,
              dy2 = y2 - y0,
              dz = dy * dx2 - dx * dy2;
          if (dz * dz / d2 > delta2 // perpendicular projected distance
              || abs((dx * dx2 + dy * dy2) / d2 - 0.5) > 0.3 // midpoint close to an end
              || a0 * a1 + b0 * b1 + c0 * c1 < cosMinDistance) { // angular distance
            resampleLineTo(x0, y0, lambda0, a0, b0, c0, x2, y2, lambda2, a /= m, b /= m, c, depth, stream);
            stream.point(x2, y2);
            resampleLineTo(x2, y2, lambda2, a, b, c, x1, y1, lambda1, a1, b1, c1, depth, stream);
          }
        }
      }
      return function(stream) {
        var lambda00, x00, y00, a00, b00, c00, // first point
            lambda0, x0, y0, a0, b0, c0; // previous point

        var resampleStream = {
          point: point,
          lineStart: lineStart,
          lineEnd: lineEnd,
          polygonStart: function() { stream.polygonStart(); resampleStream.lineStart = ringStart; },
          polygonEnd: function() { stream.polygonEnd(); resampleStream.lineStart = lineStart; }
        };

        function point(x, y) {
          x = project(x, y);
          stream.point(x[0], x[1]);
        }

        function lineStart() {
          x0 = NaN;
          resampleStream.point = linePoint;
          stream.lineStart();
        }

        function linePoint(lambda, phi) {
          var c = cartesian([lambda, phi]), p = project(lambda, phi);
          resampleLineTo(x0, y0, lambda0, a0, b0, c0, x0 = p[0], y0 = p[1], lambda0 = lambda, a0 = c[0], b0 = c[1], c0 = c[2], maxDepth, stream);
          stream.point(x0, y0);
        }

        function lineEnd() {
          resampleStream.point = point;
          stream.lineEnd();
        }

        function ringStart() {
          lineStart();
          resampleStream.point = ringPoint;
          resampleStream.lineEnd = ringEnd;
        }

        function ringPoint(lambda, phi) {
          linePoint(lambda00 = lambda, phi), x00 = x0, y00 = y0, a00 = a0, b00 = b0, c00 = c0;
          resampleStream.point = linePoint;
        }

        function ringEnd() {
          resampleLineTo(x0, y0, lambda0, a0, b0, c0, x00, y00, lambda00, a00, b00, c00, maxDepth, stream);
          resampleStream.lineEnd = lineEnd;
          lineEnd();
        }

        return resampleStream;
      };
    }

    var transformRadians = transformer({
      point: function(x, y) {
        this.stream.point(x * radians, y * radians);
      }
    });

    function transformRotate(rotate) {
      return transformer({
        point: function(x, y) {
          var r = rotate(x, y);
          return this.stream.point(r[0], r[1]);
        }
      });
    }

    function scaleTranslate(k, dx, dy, sx, sy) {
      function transform(x, y) {
        x *= sx; y *= sy;
        return [dx + k * x, dy - k * y];
      }
      transform.invert = function(x, y) {
        return [(x - dx) / k * sx, (dy - y) / k * sy];
      };
      return transform;
    }

    function scaleTranslateRotate(k, dx, dy, sx, sy, alpha) {
      if (!alpha) return scaleTranslate(k, dx, dy, sx, sy);
      var cosAlpha = cos(alpha),
          sinAlpha = sin(alpha),
          a = cosAlpha * k,
          b = sinAlpha * k,
          ai = cosAlpha / k,
          bi = sinAlpha / k,
          ci = (sinAlpha * dy - cosAlpha * dx) / k,
          fi = (sinAlpha * dx + cosAlpha * dy) / k;
      function transform(x, y) {
        x *= sx; y *= sy;
        return [a * x - b * y + dx, dy - b * x - a * y];
      }
      transform.invert = function(x, y) {
        return [sx * (ai * x - bi * y + ci), sy * (fi - bi * x - ai * y)];
      };
      return transform;
    }

    function projection(project) {
      return projectionMutator(function() { return project; })();
    }

    function projectionMutator(projectAt) {
      var project,
          k = 150, // scale
          x = 480, y = 250, // translate
          lambda = 0, phi = 0, // center
          deltaLambda = 0, deltaPhi = 0, deltaGamma = 0, rotate, // pre-rotate
          alpha = 0, // post-rotate angle
          sx = 1, // reflectX
          sy = 1, // reflectX
          theta = null, preclip = clipAntimeridian, // pre-clip angle
          x0 = null, y0, x1, y1, postclip = identity, // post-clip extent
          delta2 = 0.5, // precision
          projectResample,
          projectTransform,
          projectRotateTransform,
          cache,
          cacheStream;

      function projection(point) {
        return projectRotateTransform(point[0] * radians, point[1] * radians);
      }

      function invert(point) {
        point = projectRotateTransform.invert(point[0], point[1]);
        return point && [point[0] * degrees, point[1] * degrees];
      }

      projection.stream = function(stream) {
        return cache && cacheStream === stream ? cache : cache = transformRadians(transformRotate(rotate)(preclip(projectResample(postclip(cacheStream = stream)))));
      };

      projection.preclip = function(_) {
        return arguments.length ? (preclip = _, theta = undefined, reset()) : preclip;
      };

      projection.postclip = function(_) {
        return arguments.length ? (postclip = _, x0 = y0 = x1 = y1 = null, reset()) : postclip;
      };

      projection.clipAngle = function(_) {
        return arguments.length ? (preclip = +_ ? clipCircle(theta = _ * radians) : (theta = null, clipAntimeridian), reset()) : theta * degrees;
      };

      projection.clipExtent = function(_) {
        return arguments.length ? (postclip = _ == null ? (x0 = y0 = x1 = y1 = null, identity) : clipRectangle(x0 = +_[0][0], y0 = +_[0][1], x1 = +_[1][0], y1 = +_[1][1]), reset()) : x0 == null ? null : [[x0, y0], [x1, y1]];
      };

      projection.scale = function(_) {
        return arguments.length ? (k = +_, recenter()) : k;
      };

      projection.translate = function(_) {
        return arguments.length ? (x = +_[0], y = +_[1], recenter()) : [x, y];
      };

      projection.center = function(_) {
        return arguments.length ? (lambda = _[0] % 360 * radians, phi = _[1] % 360 * radians, recenter()) : [lambda * degrees, phi * degrees];
      };

      projection.rotate = function(_) {
        return arguments.length ? (deltaLambda = _[0] % 360 * radians, deltaPhi = _[1] % 360 * radians, deltaGamma = _.length > 2 ? _[2] % 360 * radians : 0, recenter()) : [deltaLambda * degrees, deltaPhi * degrees, deltaGamma * degrees];
      };

      projection.angle = function(_) {
        return arguments.length ? (alpha = _ % 360 * radians, recenter()) : alpha * degrees;
      };

      projection.reflectX = function(_) {
        return arguments.length ? (sx = _ ? -1 : 1, recenter()) : sx < 0;
      };

      projection.reflectY = function(_) {
        return arguments.length ? (sy = _ ? -1 : 1, recenter()) : sy < 0;
      };

      projection.precision = function(_) {
        return arguments.length ? (projectResample = resample(projectTransform, delta2 = _ * _), reset()) : sqrt(delta2);
      };

      projection.fitExtent = function(extent, object) {
        return fitExtent(projection, extent, object);
      };

      projection.fitSize = function(size, object) {
        return fitSize(projection, size, object);
      };

      projection.fitWidth = function(width, object) {
        return fitWidth(projection, width, object);
      };

      projection.fitHeight = function(height, object) {
        return fitHeight(projection, height, object);
      };

      function recenter() {
        var center = scaleTranslateRotate(k, 0, 0, sx, sy, alpha).apply(null, project(lambda, phi)),
            transform = scaleTranslateRotate(k, x - center[0], y - center[1], sx, sy, alpha);
        rotate = rotateRadians(deltaLambda, deltaPhi, deltaGamma);
        projectTransform = compose(project, transform);
        projectRotateTransform = compose(rotate, projectTransform);
        projectResample = resample(projectTransform, delta2);
        return reset();
      }

      function reset() {
        cache = cacheStream = null;
        return projection;
      }

      return function() {
        project = projectAt.apply(this, arguments);
        projection.invert = project.invert && invert;
        return recenter();
      };
    }

    function azimuthalInvert(angle) {
      return function(x, y) {
        var z = sqrt(x * x + y * y),
            c = angle(z),
            sc = sin(c),
            cc = cos(c);
        return [
          atan2(x * sc, z * cc),
          asin(z && y * sc / z)
        ];
      }
    }

    function orthographicRaw(x, y) {
      return [cos(y) * sin(x), sin(y)];
    }

    orthographicRaw.invert = azimuthalInvert(asin);

    function geoOrthographic() {
      return projection(orthographicRaw)
          .scale(249.5)
          .clipAngle(90 + epsilon);
    }

    function circOut(t) {
        return Math.sqrt(1 - --t * t);
    }
    function cubicInOut(t) {
        return t < 0.5 ? 4.0 * t * t * t : 0.5 * Math.pow(2.0 * t - 2.0, 3.0) + 1.0;
    }

    function is_date(obj) {
        return Object.prototype.toString.call(obj) === '[object Date]';
    }

    function get_interpolator(a, b) {
        if (a === b || a !== a)
            return () => a;
        const type = typeof a;
        if (type !== typeof b || Array.isArray(a) !== Array.isArray(b)) {
            throw new Error('Cannot interpolate values of different type');
        }
        if (Array.isArray(a)) {
            const arr = b.map((bi, i) => {
                return get_interpolator(a[i], bi);
            });
            return t => arr.map(fn => fn(t));
        }
        if (type === 'object') {
            if (!a || !b)
                throw new Error('Object cannot be null');
            if (is_date(a) && is_date(b)) {
                a = a.getTime();
                b = b.getTime();
                const delta = b - a;
                return t => new Date(a + t * delta);
            }
            const keys = Object.keys(b);
            const interpolators = {};
            keys.forEach(key => {
                interpolators[key] = get_interpolator(a[key], b[key]);
            });
            return t => {
                const result = {};
                keys.forEach(key => {
                    result[key] = interpolators[key](t);
                });
                return result;
            };
        }
        if (type === 'number') {
            const delta = b - a;
            return t => a + t * delta;
        }
        throw new Error(`Cannot interpolate ${type} values`);
    }
    function tweened(value, defaults = {}) {
        const store = writable(value);
        let task;
        let target_value = value;
        function set(new_value, opts) {
            if (value == null) {
                store.set(value = new_value);
                return Promise.resolve();
            }
            target_value = new_value;
            let previous_task = task;
            let started = false;
            let { delay = 0, duration = 400, easing = identity$1, interpolate = get_interpolator } = assign(assign({}, defaults), opts);
            if (duration === 0) {
                if (previous_task) {
                    previous_task.abort();
                    previous_task = null;
                }
                store.set(value = target_value);
                return Promise.resolve();
            }
            const start = now$1() + delay;
            let fn;
            task = loop(now => {
                if (now < start)
                    return true;
                if (!started) {
                    fn = interpolate(value, new_value);
                    if (typeof duration === 'function')
                        duration = duration(value, new_value);
                    started = true;
                }
                if (previous_task) {
                    previous_task.abort();
                    previous_task = null;
                }
                const elapsed = now - start;
                if (elapsed > duration) {
                    store.set(value = new_value);
                    return false;
                }
                // @ts-ignore
                store.set(value = fn(easing(elapsed / duration)));
                return true;
            });
            return task.promise;
        }
        return {
            set,
            update: (fn, opts) => set(fn(target_value, value), opts),
            subscribe: store.subscribe
        };
    }

    var type = "Topology";
    var objects = {
    	countries: {
    		type: "GeometryCollection",
    		geometries: [
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						0,
    						1,
    						2,
    						3,
    						4,
    						5
    					]
    				],
    				id: "004"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							6,
    							7,
    							8,
    							9
    						]
    					],
    					[
    						[
    							10,
    							11,
    							12
    						]
    					]
    				],
    				id: "024"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						13,
    						14,
    						15,
    						16,
    						17
    					]
    				],
    				id: "008"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						18,
    						19,
    						20,
    						21,
    						22
    					]
    				],
    				id: "784"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							23,
    							24
    						]
    					],
    					[
    						[
    							25,
    							26,
    							27,
    							28,
    							29,
    							30
    						]
    					]
    				],
    				id: "032"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						31,
    						32,
    						33,
    						34,
    						35
    					]
    				],
    				id: "051"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							36
    						]
    					],
    					[
    						[
    							37
    						]
    					],
    					[
    						[
    							38
    						]
    					],
    					[
    						[
    							39
    						]
    					],
    					[
    						[
    							40
    						]
    					],
    					[
    						[
    							41
    						]
    					],
    					[
    						[
    							42
    						]
    					],
    					[
    						[
    							43
    						]
    					]
    				],
    				id: "010"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						44
    					]
    				],
    				id: "260"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							45
    						]
    					],
    					[
    						[
    							46
    						]
    					]
    				],
    				id: "036"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						47,
    						48,
    						49,
    						50,
    						51,
    						52,
    						53
    					]
    				],
    				id: "040"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							54,
    							-35
    						]
    					],
    					[
    						[
    							55,
    							56,
    							-33,
    							57,
    							58
    						]
    					]
    				],
    				id: "031"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						59,
    						60,
    						61
    					]
    				],
    				id: "108"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						62,
    						63,
    						64,
    						65,
    						66
    					]
    				],
    				id: "056"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						67,
    						68,
    						69,
    						70,
    						71
    					]
    				],
    				id: "204"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						72,
    						73,
    						74,
    						-70,
    						75,
    						76
    					]
    				],
    				id: "854"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						77,
    						78,
    						79
    					]
    				],
    				id: "050"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						80,
    						81,
    						82,
    						83,
    						84,
    						85
    					]
    				],
    				id: "100"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							86
    						]
    					],
    					[
    						[
    							87
    						]
    					],
    					[
    						[
    							88
    						]
    					]
    				],
    				id: "044"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						89,
    						90,
    						91
    					]
    				],
    				id: "070"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						92,
    						93,
    						94,
    						95,
    						96
    					]
    				],
    				id: "112"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						97,
    						98,
    						99
    					]
    				],
    				id: "084"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						100,
    						101,
    						102,
    						103,
    						-31
    					]
    				],
    				id: "068"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-27,
    						104,
    						-103,
    						105,
    						106,
    						107,
    						108,
    						109,
    						110,
    						111,
    						112
    					]
    				],
    				id: "076"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						113,
    						114
    					]
    				],
    				id: "096"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						115,
    						116
    					]
    				],
    				id: "064"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						117,
    						118,
    						119,
    						120
    					]
    				],
    				id: "072"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						121,
    						122,
    						123,
    						124,
    						125,
    						126,
    						127
    					]
    				],
    				id: "140"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							128
    						]
    					],
    					[
    						[
    							129
    						]
    					],
    					[
    						[
    							130
    						]
    					],
    					[
    						[
    							131
    						]
    					],
    					[
    						[
    							132
    						]
    					],
    					[
    						[
    							133
    						]
    					],
    					[
    						[
    							134
    						]
    					],
    					[
    						[
    							135
    						]
    					],
    					[
    						[
    							136
    						]
    					],
    					[
    						[
    							137
    						]
    					],
    					[
    						[
    							138,
    							139,
    							140,
    							141
    						]
    					],
    					[
    						[
    							142
    						]
    					],
    					[
    						[
    							143
    						]
    					],
    					[
    						[
    							144
    						]
    					],
    					[
    						[
    							145
    						]
    					],
    					[
    						[
    							146
    						]
    					],
    					[
    						[
    							147
    						]
    					],
    					[
    						[
    							148
    						]
    					],
    					[
    						[
    							149
    						]
    					],
    					[
    						[
    							150
    						]
    					],
    					[
    						[
    							151
    						]
    					],
    					[
    						[
    							152
    						]
    					],
    					[
    						[
    							153
    						]
    					],
    					[
    						[
    							154
    						]
    					],
    					[
    						[
    							155
    						]
    					],
    					[
    						[
    							156
    						]
    					],
    					[
    						[
    							157
    						]
    					],
    					[
    						[
    							158
    						]
    					],
    					[
    						[
    							159
    						]
    					],
    					[
    						[
    							160
    						]
    					]
    				],
    				id: "124"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-51,
    						161,
    						162,
    						163
    					]
    				],
    				id: "756"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							-24,
    							164
    						]
    					],
    					[
    						[
    							-30,
    							165,
    							166,
    							-101
    						]
    					]
    				],
    				id: "152"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							167
    						]
    					],
    					[
    						[
    							168,
    							169,
    							170,
    							171,
    							172,
    							173,
    							-117,
    							174,
    							175,
    							176,
    							177,
    							-4,
    							178,
    							179,
    							180,
    							181,
    							182,
    							183
    						]
    					]
    				],
    				id: "156"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						184,
    						185,
    						186,
    						187,
    						-73,
    						188
    					]
    				],
    				id: "384"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						189,
    						190,
    						191,
    						192,
    						193,
    						194,
    						-128,
    						195
    					]
    				],
    				id: "120"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						196,
    						197,
    						-60,
    						198,
    						199,
    						200,
    						201,
    						-10,
    						202,
    						-13,
    						203,
    						-126,
    						204
    					]
    				],
    				id: "180"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-12,
    						205,
    						206,
    						-196,
    						-127,
    						-204
    					]
    				],
    				id: "178"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						207,
    						208,
    						209,
    						210,
    						211,
    						-107,
    						212
    					]
    				],
    				id: "170"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						213,
    						214,
    						215,
    						216
    					]
    				],
    				id: "188"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						217
    					]
    				],
    				id: "192"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						218,
    						219
    					]
    				],
    				id: "-99"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						220,
    						-220
    					]
    				],
    				id: "196"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-53,
    						221,
    						222,
    						223
    					]
    				],
    				id: "203"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						224,
    						225,
    						-222,
    						-52,
    						-164,
    						226,
    						227,
    						-64,
    						228,
    						229,
    						230
    					]
    				],
    				id: "276"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						231,
    						232,
    						233,
    						234
    					]
    				],
    				id: "262"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							235
    						]
    					],
    					[
    						[
    							-231,
    							236
    						]
    					]
    				],
    				id: "208"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						237,
    						238
    					]
    				],
    				id: "214"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						239,
    						240,
    						241,
    						242,
    						243,
    						244,
    						245,
    						246
    					]
    				],
    				id: "012"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						247,
    						-208,
    						248
    					]
    				],
    				id: "218"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						249,
    						250,
    						251,
    						252,
    						253
    					]
    				],
    				id: "818"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						254,
    						255,
    						256,
    						-235
    					]
    				],
    				id: "232"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						257,
    						258,
    						259,
    						260
    					]
    				],
    				id: "724"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						261,
    						262,
    						263
    					]
    				],
    				id: "233"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-234,
    						264,
    						265,
    						266,
    						267,
    						268,
    						269,
    						-255
    					]
    				],
    				id: "231"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						270,
    						271,
    						272,
    						273
    					]
    				],
    				id: "246"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							274
    						]
    					],
    					[
    						[
    							275
    						]
    					]
    				],
    				id: "242"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						276
    					]
    				],
    				id: "238"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							277,
    							278,
    							279,
    							-111
    						]
    					],
    					[
    						[
    							280
    						]
    					],
    					[
    						[
    							281,
    							-227,
    							-163,
    							282,
    							283,
    							-259,
    							284,
    							-66
    						]
    					]
    				],
    				id: "250"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						285,
    						286,
    						-190,
    						-207
    					]
    				],
    				id: "266"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							287,
    							288
    						]
    					],
    					[
    						[
    							289
    						]
    					]
    				],
    				id: "826"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						290,
    						291,
    						-58,
    						-32,
    						292
    					]
    				],
    				id: "268"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						293,
    						-189,
    						-77,
    						294
    					]
    				],
    				id: "288"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						295,
    						296,
    						297,
    						298,
    						299,
    						300,
    						-187
    					]
    				],
    				id: "324"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						301,
    						302
    					]
    				],
    				id: "270"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						303,
    						304,
    						-299
    					]
    				],
    				id: "624"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						305,
    						-191,
    						-287
    					]
    				],
    				id: "226"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							306
    						]
    					],
    					[
    						[
    							307,
    							-15,
    							308,
    							-84,
    							309
    						]
    					]
    				],
    				id: "300"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						310
    					]
    				],
    				id: "304"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						311,
    						312,
    						-100,
    						313,
    						314,
    						315
    					]
    				],
    				id: "320"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						316,
    						317,
    						-109,
    						318
    					]
    				],
    				id: "328"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						319,
    						320,
    						-315,
    						321,
    						322
    					]
    				],
    				id: "340"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						323,
    						-92,
    						324,
    						325,
    						326,
    						327
    					]
    				],
    				id: "191"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-239,
    						328
    					]
    				],
    				id: "332"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-48,
    						329,
    						330,
    						331,
    						332,
    						-328,
    						333
    					]
    				],
    				id: "348"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							334
    						]
    					],
    					[
    						[
    							335,
    							336
    						]
    					],
    					[
    						[
    							337
    						]
    					],
    					[
    						[
    							338
    						]
    					],
    					[
    						[
    							339
    						]
    					],
    					[
    						[
    							340
    						]
    					],
    					[
    						[
    							341
    						]
    					],
    					[
    						[
    							342
    						]
    					],
    					[
    						[
    							343,
    							344
    						]
    					],
    					[
    						[
    							345
    						]
    					],
    					[
    						[
    							346
    						]
    					],
    					[
    						[
    							347,
    							348
    						]
    					],
    					[
    						[
    							349
    						]
    					]
    				],
    				id: "360"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-177,
    						350,
    						-175,
    						-116,
    						-174,
    						351,
    						-80,
    						352,
    						353
    					]
    				],
    				id: "356"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						354,
    						-288
    					]
    				],
    				id: "372"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						355,
    						-6,
    						356,
    						357,
    						358,
    						359,
    						-55,
    						-34,
    						-57,
    						360
    					]
    				],
    				id: "364"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						361,
    						362,
    						363,
    						364,
    						365,
    						366,
    						-359
    					]
    				],
    				id: "368"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						367
    					]
    				],
    				id: "352"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						368,
    						369,
    						370,
    						-254,
    						371,
    						372,
    						373
    					]
    				],
    				id: "376"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							374
    						]
    					],
    					[
    						[
    							375
    						]
    					],
    					[
    						[
    							376,
    							377,
    							-283,
    							-162,
    							-50
    						]
    					]
    				],
    				id: "380"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						378
    					]
    				],
    				id: "388"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-369,
    						379,
    						-365,
    						380,
    						381,
    						-371,
    						382
    					]
    				],
    				id: "400"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							383
    						]
    					],
    					[
    						[
    							384
    						]
    					],
    					[
    						[
    							385
    						]
    					]
    				],
    				id: "392"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						386,
    						387,
    						388,
    						389,
    						-181,
    						390
    					]
    				],
    				id: "398"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						391,
    						392,
    						393,
    						394,
    						-267,
    						395
    					]
    				],
    				id: "404"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-391,
    						-180,
    						396,
    						397
    					]
    				],
    				id: "417"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						398,
    						399,
    						400,
    						401
    					]
    				],
    				id: "116"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						402,
    						403
    					]
    				],
    				id: "410"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-18,
    						404,
    						405,
    						406
    					]
    				],
    				id: "-99"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						407,
    						408,
    						-363
    					]
    				],
    				id: "414"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						409,
    						410,
    						-172,
    						411,
    						-400
    					]
    				],
    				id: "418"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-373,
    						412,
    						413
    					]
    				],
    				id: "422"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						414,
    						415,
    						-296,
    						-186
    					]
    				],
    				id: "430"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						416,
    						-247,
    						417,
    						418,
    						-252,
    						419,
    						420
    					]
    				],
    				id: "434"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						421
    					]
    				],
    				id: "144"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						422
    					]
    				],
    				id: "426"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						423,
    						424,
    						425,
    						-93,
    						426
    					]
    				],
    				id: "440"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-228,
    						-282,
    						-65
    					]
    				],
    				id: "442"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						427,
    						-264,
    						428,
    						-94,
    						-426
    					]
    				],
    				id: "428"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-244,
    						429,
    						430
    					]
    				],
    				id: "504"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						431,
    						432
    					]
    				],
    				id: "498"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						433
    					]
    				],
    				id: "450"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						434,
    						-98,
    						-313,
    						435,
    						436
    					]
    				],
    				id: "484"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-407,
    						437,
    						-85,
    						-309,
    						-14
    					]
    				],
    				id: "807"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						438,
    						-241,
    						439,
    						-74,
    						-188,
    						-301,
    						440
    					]
    				],
    				id: "466"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						441,
    						-78,
    						-352,
    						-173,
    						-411,
    						442
    					]
    				],
    				id: "104"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						443,
    						-325,
    						-91,
    						444,
    						-405,
    						-17
    					]
    				],
    				id: "499"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						445,
    						-183
    					]
    				],
    				id: "496"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						446,
    						447,
    						448,
    						449,
    						450,
    						451,
    						452,
    						453
    					]
    				],
    				id: "508"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						454,
    						455,
    						456,
    						-242,
    						-439
    					]
    				],
    				id: "478"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-454,
    						457,
    						458
    					]
    				],
    				id: "454"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							459,
    							460
    						]
    					],
    					[
    						[
    							-348,
    							461,
    							-115,
    							462
    						]
    					]
    				],
    				id: "458"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						463,
    						-8,
    						464,
    						-119,
    						465
    					]
    				],
    				id: "516"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						466
    					]
    				],
    				id: "540"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-75,
    						-440,
    						-240,
    						-417,
    						467,
    						-194,
    						468,
    						-71
    					]
    				],
    				id: "562"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						469,
    						-72,
    						-469,
    						-193
    					]
    				],
    				id: "566"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						470,
    						-323,
    						471,
    						-215
    					]
    				],
    				id: "558"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-229,
    						-63,
    						472
    					]
    				],
    				id: "528"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							473,
    							-274,
    							474,
    							475
    						]
    					],
    					[
    						[
    							476
    						]
    					],
    					[
    						[
    							477
    						]
    					],
    					[
    						[
    							478
    						]
    					]
    				],
    				id: "578"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-351,
    						-176
    					]
    				],
    				id: "524"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							479
    						]
    					],
    					[
    						[
    							480
    						]
    					]
    				],
    				id: "554"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							481,
    							482,
    							-22,
    							483
    						]
    					],
    					[
    						[
    							-20,
    							484
    						]
    					]
    				],
    				id: "512"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-178,
    						-354,
    						485,
    						-357,
    						-5
    					]
    				],
    				id: "586"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						486,
    						-217,
    						487,
    						-210
    					]
    				],
    				id: "591"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-167,
    						488,
    						-249,
    						-213,
    						-106,
    						-102
    					]
    				],
    				id: "604"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							489
    						]
    					],
    					[
    						[
    							490
    						]
    					],
    					[
    						[
    							491
    						]
    					],
    					[
    						[
    							492
    						]
    					],
    					[
    						[
    							493
    						]
    					],
    					[
    						[
    							494
    						]
    					],
    					[
    						[
    							495
    						]
    					]
    				],
    				id: "608"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							496
    						]
    					],
    					[
    						[
    							497
    						]
    					],
    					[
    						[
    							-344,
    							498
    						]
    					],
    					[
    						[
    							499
    						]
    					]
    				],
    				id: "598"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-226,
    						500,
    						501,
    						-427,
    						-97,
    						502,
    						503,
    						-223
    					]
    				],
    				id: "616"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						504
    					]
    				],
    				id: "630"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						505,
    						506,
    						-404,
    						507,
    						-169
    					]
    				],
    				id: "408"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-261,
    						508
    					]
    				],
    				id: "620"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-104,
    						-105,
    						-26
    					]
    				],
    				id: "600"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-383,
    						-370
    					]
    				],
    				id: "275"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						509,
    						510
    					]
    				],
    				id: "634"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						511,
    						-433,
    						512,
    						513,
    						-81,
    						514,
    						-332
    					]
    				],
    				id: "642"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							515
    						]
    					],
    					[
    						[
    							-502,
    							516,
    							-424
    						]
    					],
    					[
    						[
    							517
    						]
    					],
    					[
    						[
    							518
    						]
    					],
    					[
    						[
    							519
    						]
    					],
    					[
    						[
    							520
    						]
    					],
    					[
    						[
    							521
    						]
    					],
    					[
    						[
    							-506,
    							-184,
    							-446,
    							-182,
    							-390,
    							522,
    							-59,
    							-292,
    							523,
    							524,
    							-95,
    							-429,
    							-263,
    							525,
    							-271,
    							-474,
    							526
    						]
    					],
    					[
    						[
    							527
    						]
    					],
    					[
    						[
    							528
    						]
    					],
    					[
    						[
    							529
    						]
    					]
    				],
    				id: "643"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						530,
    						-61,
    						-198,
    						531
    					]
    				],
    				id: "646"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-243,
    						-457,
    						532,
    						-430
    					]
    				],
    				id: "732"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						533,
    						-381,
    						-364,
    						-409,
    						534,
    						-511,
    						535,
    						-23,
    						-483,
    						536
    					]
    				],
    				id: "682"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						537,
    						538,
    						-123,
    						539,
    						-420,
    						-251,
    						540,
    						-256,
    						-270,
    						541
    					]
    				],
    				id: "729"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						542,
    						-268,
    						-395,
    						543,
    						-205,
    						-125,
    						544,
    						-538
    					]
    				],
    				id: "728"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						545,
    						-455,
    						-441,
    						-300,
    						-305,
    						546,
    						-303
    					]
    				],
    				id: "686"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							547
    						]
    					],
    					[
    						[
    							548
    						]
    					],
    					[
    						[
    							549
    						]
    					],
    					[
    						[
    							550
    						]
    					],
    					[
    						[
    							551
    						]
    					]
    				],
    				id: "090"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						552,
    						-297,
    						-416
    					]
    				],
    				id: "694"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						553,
    						-316,
    						-321
    					]
    				],
    				id: "222"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-265,
    						-233,
    						554,
    						555
    					]
    				],
    				id: "-99"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-396,
    						-266,
    						-556,
    						556
    					]
    				],
    				id: "706"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-86,
    						-438,
    						-406,
    						-445,
    						-90,
    						-324,
    						-333,
    						-515
    					]
    				],
    				id: "688"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						557,
    						-279,
    						558,
    						-110,
    						-318
    					]
    				],
    				id: "740"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-504,
    						559,
    						-330,
    						-54,
    						-224
    					]
    				],
    				id: "703"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-49,
    						-334,
    						-327,
    						560,
    						-377
    					]
    				],
    				id: "705"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-475,
    						-273,
    						561
    					]
    				],
    				id: "752"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						562,
    						-450
    					]
    				],
    				id: "748"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-380,
    						-374,
    						-414,
    						563,
    						564,
    						-366
    					]
    				],
    				id: "760"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-468,
    						-421,
    						-540,
    						-122,
    						-195
    					]
    				],
    				id: "148"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						565,
    						-295,
    						-76,
    						-69
    					]
    				],
    				id: "768"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						566,
    						-461,
    						567,
    						-443,
    						-410,
    						-399
    					]
    				],
    				id: "764"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-397,
    						-179,
    						-3,
    						568
    					]
    				],
    				id: "762"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-356,
    						569,
    						-388,
    						570,
    						-1
    					]
    				],
    				id: "795"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						571,
    						-336
    					]
    				],
    				id: "626"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						572
    					]
    				],
    				id: "780"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-246,
    						573,
    						-418
    					]
    				],
    				id: "788"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							-293,
    							-36,
    							-360,
    							-367,
    							-565,
    							574
    						]
    					],
    					[
    						[
    							-310,
    							-83,
    							575
    						]
    					]
    				],
    				id: "792"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						576
    					]
    				],
    				id: "158"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-393,
    						577,
    						-447,
    						-459,
    						578,
    						-201,
    						579,
    						-199,
    						-62,
    						-531,
    						580
    					]
    				],
    				id: "834"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-532,
    						-197,
    						-544,
    						-394,
    						-581
    					]
    				],
    				id: "800"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-525,
    						581,
    						-513,
    						-432,
    						-512,
    						-331,
    						-560,
    						-503,
    						-96
    					]
    				],
    				id: "804"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-113,
    						582,
    						-28
    					]
    				],
    				id: "858"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							583
    						]
    					],
    					[
    						[
    							584
    						]
    					],
    					[
    						[
    							585
    						]
    					],
    					[
    						[
    							586
    						]
    					],
    					[
    						[
    							587
    						]
    					],
    					[
    						[
    							588,
    							-437,
    							589,
    							-139
    						]
    					],
    					[
    						[
    							590
    						]
    					],
    					[
    						[
    							591
    						]
    					],
    					[
    						[
    							592
    						]
    					],
    					[
    						[
    							-141,
    							593
    						]
    					]
    				],
    				id: "840"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-571,
    						-387,
    						-398,
    						-569,
    						-2
    					]
    				],
    				id: "860"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						594,
    						-319,
    						-108,
    						-212
    					]
    				],
    				id: "862"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						595,
    						-401,
    						-412,
    						-171
    					]
    				],
    				id: "704"
    			},
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							596
    						]
    					],
    					[
    						[
    							597
    						]
    					]
    				],
    				id: "548"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						598,
    						-537,
    						-482
    					]
    				],
    				id: "887"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-466,
    						-118,
    						599,
    						-451,
    						-563,
    						-449,
    						600
    					],
    					[
    						-423
    					]
    				],
    				id: "710"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-458,
    						-453,
    						601,
    						-120,
    						-465,
    						-7,
    						-202,
    						-579
    					]
    				],
    				id: "894"
    			},
    			{
    				type: "Polygon",
    				arcs: [
    					[
    						-600,
    						-121,
    						-602,
    						-452
    					]
    				],
    				id: "716"
    			}
    		]
    	},
    	land: {
    		type: "GeometryCollection",
    		geometries: [
    			{
    				type: "MultiPolygon",
    				arcs: [
    					[
    						[
    							595,
    							401,
    							566,
    							459,
    							567,
    							441,
    							78,
    							352,
    							485,
    							357,
    							361,
    							407,
    							534,
    							509,
    							535,
    							18,
    							484,
    							20,
    							483,
    							598,
    							533,
    							381,
    							249,
    							540,
    							256,
    							231,
    							554,
    							556,
    							391,
    							577,
    							447,
    							600,
    							463,
    							8,
    							202,
    							10,
    							205,
    							285,
    							305,
    							191,
    							469,
    							67,
    							565,
    							293,
    							184,
    							414,
    							552,
    							297,
    							303,
    							546,
    							301,
    							545,
    							455,
    							532,
    							430,
    							244,
    							573,
    							418,
    							252,
    							371,
    							412,
    							563,
    							574,
    							290,
    							523,
    							581,
    							513,
    							81,
    							575,
    							307,
    							15,
    							443,
    							325,
    							560,
    							377,
    							283,
    							259,
    							508,
    							257,
    							284,
    							66,
    							472,
    							229,
    							236,
    							224,
    							500,
    							516,
    							424,
    							427,
    							261,
    							525,
    							271,
    							561,
    							475,
    							526,
    							506,
    							402,
    							507,
    							169
    						],
    						[
    							123,
    							544,
    							538
    						],
    						[
    							199,
    							579
    						],
    						[
    							542,
    							268,
    							541
    						],
    						[
    							388,
    							522,
    							55,
    							360,
    							569
    						]
    					],
    					[
    						[
    							24,
    							164
    						]
    					],
    					[
    						[
    							582,
    							28,
    							165,
    							488,
    							247,
    							208,
    							486,
    							213,
    							470,
    							319,
    							553,
    							311,
    							435,
    							589,
    							139,
    							593,
    							141,
    							588,
    							434,
    							98,
    							313,
    							321,
    							471,
    							215,
    							487,
    							210,
    							594,
    							316,
    							557,
    							279,
    							111
    						],
    						[
    							558,
    							277
    						]
    					],
    					[
    						[
    							36
    						]
    					],
    					[
    						[
    							37
    						]
    					],
    					[
    						[
    							38
    						]
    					],
    					[
    						[
    							39
    						]
    					],
    					[
    						[
    							40
    						]
    					],
    					[
    						[
    							41
    						]
    					],
    					[
    						[
    							42
    						]
    					],
    					[
    						[
    							43
    						]
    					],
    					[
    						[
    							44
    						]
    					],
    					[
    						[
    							45
    						]
    					],
    					[
    						[
    							46
    						]
    					],
    					[
    						[
    							86
    						]
    					],
    					[
    						[
    							87
    						]
    					],
    					[
    						[
    							88
    						]
    					],
    					[
    						[
    							461,
    							113,
    							462,
    							348
    						]
    					],
    					[
    						[
    							128
    						]
    					],
    					[
    						[
    							129
    						]
    					],
    					[
    						[
    							130
    						]
    					],
    					[
    						[
    							131
    						]
    					],
    					[
    						[
    							132
    						]
    					],
    					[
    						[
    							133
    						]
    					],
    					[
    						[
    							134
    						]
    					],
    					[
    						[
    							135
    						]
    					],
    					[
    						[
    							136
    						]
    					],
    					[
    						[
    							137
    						]
    					],
    					[
    						[
    							142
    						]
    					],
    					[
    						[
    							143
    						]
    					],
    					[
    						[
    							144
    						]
    					],
    					[
    						[
    							145
    						]
    					],
    					[
    						[
    							146
    						]
    					],
    					[
    						[
    							147
    						]
    					],
    					[
    						[
    							148
    						]
    					],
    					[
    						[
    							149
    						]
    					],
    					[
    						[
    							150
    						]
    					],
    					[
    						[
    							151
    						]
    					],
    					[
    						[
    							152
    						]
    					],
    					[
    						[
    							153
    						]
    					],
    					[
    						[
    							154
    						]
    					],
    					[
    						[
    							155
    						]
    					],
    					[
    						[
    							156
    						]
    					],
    					[
    						[
    							157
    						]
    					],
    					[
    						[
    							158
    						]
    					],
    					[
    						[
    							159
    						]
    					],
    					[
    						[
    							160
    						]
    					],
    					[
    						[
    							167
    						]
    					],
    					[
    						[
    							217
    						]
    					],
    					[
    						[
    							218,
    							220
    						]
    					],
    					[
    						[
    							235
    						]
    					],
    					[
    						[
    							237,
    							328
    						]
    					],
    					[
    						[
    							274
    						]
    					],
    					[
    						[
    							275
    						]
    					],
    					[
    						[
    							276
    						]
    					],
    					[
    						[
    							280
    						]
    					],
    					[
    						[
    							288,
    							354
    						]
    					],
    					[
    						[
    							289
    						]
    					],
    					[
    						[
    							306
    						]
    					],
    					[
    						[
    							310
    						]
    					],
    					[
    						[
    							334
    						]
    					],
    					[
    						[
    							336,
    							571
    						]
    					],
    					[
    						[
    							337
    						]
    					],
    					[
    						[
    							338
    						]
    					],
    					[
    						[
    							339
    						]
    					],
    					[
    						[
    							340
    						]
    					],
    					[
    						[
    							341
    						]
    					],
    					[
    						[
    							342
    						]
    					],
    					[
    						[
    							344,
    							498
    						]
    					],
    					[
    						[
    							345
    						]
    					],
    					[
    						[
    							346
    						]
    					],
    					[
    						[
    							349
    						]
    					],
    					[
    						[
    							367
    						]
    					],
    					[
    						[
    							374
    						]
    					],
    					[
    						[
    							375
    						]
    					],
    					[
    						[
    							378
    						]
    					],
    					[
    						[
    							383
    						]
    					],
    					[
    						[
    							384
    						]
    					],
    					[
    						[
    							385
    						]
    					],
    					[
    						[
    							421
    						]
    					],
    					[
    						[
    							433
    						]
    					],
    					[
    						[
    							466
    						]
    					],
    					[
    						[
    							476
    						]
    					],
    					[
    						[
    							477
    						]
    					],
    					[
    						[
    							478
    						]
    					],
    					[
    						[
    							479
    						]
    					],
    					[
    						[
    							480
    						]
    					],
    					[
    						[
    							489
    						]
    					],
    					[
    						[
    							490
    						]
    					],
    					[
    						[
    							491
    						]
    					],
    					[
    						[
    							492
    						]
    					],
    					[
    						[
    							493
    						]
    					],
    					[
    						[
    							494
    						]
    					],
    					[
    						[
    							495
    						]
    					],
    					[
    						[
    							496
    						]
    					],
    					[
    						[
    							497
    						]
    					],
    					[
    						[
    							499
    						]
    					],
    					[
    						[
    							504
    						]
    					],
    					[
    						[
    							515
    						]
    					],
    					[
    						[
    							517
    						]
    					],
    					[
    						[
    							518
    						]
    					],
    					[
    						[
    							519
    						]
    					],
    					[
    						[
    							520
    						]
    					],
    					[
    						[
    							521
    						]
    					],
    					[
    						[
    							527
    						]
    					],
    					[
    						[
    							528
    						]
    					],
    					[
    						[
    							529
    						]
    					],
    					[
    						[
    							547
    						]
    					],
    					[
    						[
    							548
    						]
    					],
    					[
    						[
    							549
    						]
    					],
    					[
    						[
    							550
    						]
    					],
    					[
    						[
    							551
    						]
    					],
    					[
    						[
    							572
    						]
    					],
    					[
    						[
    							576
    						]
    					],
    					[
    						[
    							583
    						]
    					],
    					[
    						[
    							584
    						]
    					],
    					[
    						[
    							585
    						]
    					],
    					[
    						[
    							586
    						]
    					],
    					[
    						[
    							587
    						]
    					],
    					[
    						[
    							590
    						]
    					],
    					[
    						[
    							591
    						]
    					],
    					[
    						[
    							592
    						]
    					],
    					[
    						[
    							596
    						]
    					],
    					[
    						[
    							597
    						]
    					]
    				]
    			}
    		]
    	}
    };
    var arcs = [
    	[
    		[
    			67002,
    			71642
    		],
    		[
    			284,
    			-224
    		],
    		[
    			209,
    			79
    		],
    		[
    			58,
    			268
    		],
    		[
    			219,
    			89
    		],
    		[
    			157,
    			180
    		],
    		[
    			55,
    			472
    		],
    		[
    			234,
    			114
    		],
    		[
    			44,
    			211
    		],
    		[
    			131,
    			-158
    		],
    		[
    			84,
    			-19
    		]
    	],
    	[
    		[
    			68477,
    			72654
    		],
    		[
    			154,
    			-4
    		],
    		[
    			210,
    			-124
    		]
    	],
    	[
    		[
    			68841,
    			72526
    		],
    		[
    			85,
    			-72
    		],
    		[
    			201,
    			189
    		],
    		[
    			93,
    			-114
    		],
    		[
    			90,
    			271
    		],
    		[
    			166,
    			-12
    		],
    		[
    			43,
    			86
    		],
    		[
    			29,
    			239
    		],
    		[
    			120,
    			205
    		],
    		[
    			150,
    			-134
    		],
    		[
    			-30,
    			-181
    		],
    		[
    			84,
    			-28
    		],
    		[
    			-26,
    			-496
    		],
    		[
    			110,
    			-194
    		],
    		[
    			97,
    			125
    		],
    		[
    			123,
    			58
    		],
    		[
    			173,
    			265
    		],
    		[
    			192,
    			-44
    		],
    		[
    			286,
    			-1
    		]
    	],
    	[
    		[
    			70827,
    			72688
    		],
    		[
    			50,
    			-169
    		]
    	],
    	[
    		[
    			70877,
    			72519
    		],
    		[
    			-162,
    			-67
    		],
    		[
    			-141,
    			-109
    		],
    		[
    			-319,
    			-68
    		],
    		[
    			-298,
    			-124
    		],
    		[
    			-163,
    			-258
    		],
    		[
    			66,
    			-250
    		],
    		[
    			32,
    			-294
    		],
    		[
    			-139,
    			-248
    		],
    		[
    			12,
    			-227
    		],
    		[
    			-76,
    			-213
    		],
    		[
    			-265,
    			18
    		],
    		[
    			110,
    			-390
    		],
    		[
    			-177,
    			-150
    		],
    		[
    			-118,
    			-356
    		],
    		[
    			15,
    			-355
    		],
    		[
    			-108,
    			-166
    		],
    		[
    			-103,
    			55
    		],
    		[
    			-212,
    			-77
    		],
    		[
    			-31,
    			-166
    		],
    		[
    			-207,
    			1
    		],
    		[
    			-154,
    			-334
    		],
    		[
    			-10,
    			-503
    		],
    		[
    			-361,
    			-246
    		],
    		[
    			-194,
    			52
    		],
    		[
    			-56,
    			-129
    		],
    		[
    			-166,
    			75
    		],
    		[
    			-278,
    			-88
    		],
    		[
    			-465,
    			301
    		]
    	],
    	[
    		[
    			66909,
    			68203
    		],
    		[
    			252,
    			536
    		],
    		[
    			-23,
    			380
    		],
    		[
    			-210,
    			100
    		],
    		[
    			-22,
    			375
    		],
    		[
    			-91,
    			472
    		],
    		[
    			119,
    			323
    		],
    		[
    			-121,
    			87
    		],
    		[
    			76,
    			430
    		],
    		[
    			113,
    			736
    		]
    	],
    	[
    		[
    			56642,
    			44124
    		],
    		[
    			29,
    			-184
    		],
    		[
    			-32,
    			-286
    		],
    		[
    			49,
    			-277
    		],
    		[
    			-41,
    			-222
    		],
    		[
    			24,
    			-203
    		],
    		[
    			-579,
    			7
    		],
    		[
    			-13,
    			-1880
    		],
    		[
    			188,
    			-483
    		],
    		[
    			181,
    			-369
    		]
    	],
    	[
    		[
    			56448,
    			40227
    		],
    		[
    			-510,
    			-241
    		],
    		[
    			-673,
    			83
    		],
    		[
    			-192,
    			284
    		],
    		[
    			-1126,
    			-26
    		],
    		[
    			-42,
    			-41
    		],
    		[
    			-166,
    			267
    		],
    		[
    			-180,
    			17
    		],
    		[
    			-166,
    			-100
    		],
    		[
    			-134,
    			-113
    		]
    	],
    	[
    		[
    			53259,
    			40357
    		],
    		[
    			-26,
    			372
    		],
    		[
    			38,
    			519
    		],
    		[
    			96,
    			541
    		],
    		[
    			15,
    			254
    		],
    		[
    			90,
    			532
    		],
    		[
    			66,
    			243
    		],
    		[
    			159,
    			386
    		],
    		[
    			90,
    			263
    		],
    		[
    			29,
    			438
    		],
    		[
    			-15,
    			335
    		],
    		[
    			-83,
    			211
    		],
    		[
    			-74,
    			358
    		],
    		[
    			-68,
    			355
    		],
    		[
    			15,
    			122
    		],
    		[
    			85,
    			235
    		],
    		[
    			-84,
    			570
    		],
    		[
    			-57,
    			396
    		],
    		[
    			-139,
    			374
    		],
    		[
    			26,
    			115
    		]
    	],
    	[
    		[
    			53422,
    			46976
    		],
    		[
    			115,
    			79
    		],
    		[
    			80,
    			-11
    		],
    		[
    			98,
    			71
    		],
    		[
    			820,
    			-8
    		],
    		[
    			68,
    			-440
    		],
    		[
    			80,
    			-354
    		],
    		[
    			64,
    			-191
    		],
    		[
    			106,
    			-309
    		],
    		[
    			184,
    			47
    		],
    		[
    			91,
    			83
    		],
    		[
    			154,
    			-83
    		],
    		[
    			42,
    			148
    		],
    		[
    			69,
    			344
    		],
    		[
    			172,
    			23
    		],
    		[
    			15,
    			103
    		],
    		[
    			142,
    			2
    		],
    		[
    			-24,
    			-213
    		],
    		[
    			337,
    			5
    		],
    		[
    			5,
    			-372
    		],
    		[
    			56,
    			-228
    		],
    		[
    			-41,
    			-356
    		],
    		[
    			21,
    			-363
    		],
    		[
    			93,
    			-219
    		],
    		[
    			-15,
    			-703
    		],
    		[
    			68,
    			54
    		],
    		[
    			121,
    			-15
    		],
    		[
    			172,
    			89
    		],
    		[
    			127,
    			-35
    		]
    	],
    	[
    		[
    			53383,
    			47159
    		],
    		[
    			-74,
    			444
    		]
    	],
    	[
    		[
    			53309,
    			47603
    		],
    		[
    			112,
    			255
    		],
    		[
    			84,
    			100
    		],
    		[
    			104,
    			-203
    		]
    	],
    	[
    		[
    			53609,
    			47755
    		],
    		[
    			-101,
    			-124
    		],
    		[
    			-45,
    			-152
    		],
    		[
    			-9,
    			-258
    		],
    		[
    			-71,
    			-62
    		]
    	],
    	[
    		[
    			55719,
    			75309
    		],
    		[
    			-35,
    			-201
    		],
    		[
    			39,
    			-254
    		],
    		[
    			115,
    			-144
    		]
    	],
    	[
    		[
    			55838,
    			74710
    		],
    		[
    			-5,
    			-155
    		],
    		[
    			-91,
    			-85
    		],
    		[
    			-16,
    			-192
    		],
    		[
    			-129,
    			-287
    		]
    	],
    	[
    		[
    			55597,
    			73991
    		],
    		[
    			-48,
    			41
    		],
    		[
    			-5,
    			130
    		],
    		[
    			-154,
    			199
    		],
    		[
    			-24,
    			281
    		],
    		[
    			23,
    			403
    		],
    		[
    			38,
    			184
    		],
    		[
    			-47,
    			93
    		]
    	],
    	[
    		[
    			55380,
    			75322
    		],
    		[
    			-18,
    			188
    		],
    		[
    			120,
    			291
    		],
    		[
    			18,
    			-111
    		],
    		[
    			75,
    			52
    		]
    	],
    	[
    		[
    			55575,
    			75742
    		],
    		[
    			59,
    			-159
    		],
    		[
    			66,
    			-60
    		],
    		[
    			19,
    			-214
    		]
    	],
    	[
    		[
    			64327,
    			64904
    		],
    		[
    			49,
    			29
    		],
    		[
    			11,
    			-162
    		],
    		[
    			217,
    			93
    		],
    		[
    			230,
    			-15
    		],
    		[
    			168,
    			-18
    		],
    		[
    			190,
    			400
    		],
    		[
    			207,
    			379
    		],
    		[
    			176,
    			364
    		]
    	],
    	[
    		[
    			65575,
    			65974
    		],
    		[
    			52,
    			-202
    		]
    	],
    	[
    		[
    			65627,
    			65772
    		],
    		[
    			38,
    			-466
    		]
    	],
    	[
    		[
    			65665,
    			65306
    		],
    		[
    			-142,
    			-3
    		],
    		[
    			-23,
    			-384
    		],
    		[
    			50,
    			-82
    		],
    		[
    			-126,
    			-117
    		],
    		[
    			-1,
    			-241
    		],
    		[
    			-81,
    			-245
    		],
    		[
    			-7,
    			-238
    		]
    	],
    	[
    		[
    			65335,
    			63996
    		],
    		[
    			-56,
    			-125
    		],
    		[
    			-835,
    			298
    		],
    		[
    			-106,
    			599
    		],
    		[
    			-11,
    			136
    		]
    	],
    	[
    		[
    			31400,
    			18145
    		],
    		[
    			-168,
    			16
    		],
    		[
    			-297,
    			1
    		],
    		[
    			0,
    			1319
    		]
    	],
    	[
    		[
    			30935,
    			19481
    		],
    		[
    			106,
    			-274
    		],
    		[
    			139,
    			-443
    		],
    		[
    			361,
    			-355
    		],
    		[
    			389,
    			-147
    		],
    		[
    			-125,
    			-296
    		],
    		[
    			-264,
    			-29
    		],
    		[
    			-141,
    			208
    		]
    	],
    	[
    		[
    			32587,
    			37434
    		],
    		[
    			511,
    			-964
    		],
    		[
    			227,
    			-89
    		],
    		[
    			339,
    			-437
    		],
    		[
    			286,
    			-231
    		],
    		[
    			40,
    			-261
    		],
    		[
    			-273,
    			-898
    		],
    		[
    			280,
    			-160
    		],
    		[
    			312,
    			-91
    		],
    		[
    			220,
    			95
    		],
    		[
    			252,
    			453
    		],
    		[
    			45,
    			521
    		]
    	],
    	[
    		[
    			34826,
    			35372
    		],
    		[
    			138,
    			114
    		],
    		[
    			139,
    			-341
    		],
    		[
    			-6,
    			-472
    		],
    		[
    			-234,
    			-326
    		],
    		[
    			-186,
    			-241
    		],
    		[
    			-314,
    			-573
    		],
    		[
    			-370,
    			-806
    		]
    	],
    	[
    		[
    			33993,
    			32727
    		],
    		[
    			-70,
    			-473
    		],
    		[
    			-74,
    			-607
    		],
    		[
    			3,
    			-588
    		],
    		[
    			-61,
    			-132
    		],
    		[
    			-21,
    			-382
    		]
    	],
    	[
    		[
    			33770,
    			30545
    		],
    		[
    			-19,
    			-308
    		],
    		[
    			353,
    			-506
    		],
    		[
    			-38,
    			-408
    		],
    		[
    			173,
    			-257
    		],
    		[
    			-14,
    			-289
    		],
    		[
    			-267,
    			-757
    		],
    		[
    			-412,
    			-317
    		],
    		[
    			-557,
    			-123
    		],
    		[
    			-305,
    			59
    		],
    		[
    			59,
    			-352
    		],
    		[
    			-57,
    			-442
    		],
    		[
    			51,
    			-298
    		],
    		[
    			-167,
    			-208
    		],
    		[
    			-284,
    			-82
    		],
    		[
    			-267,
    			216
    		],
    		[
    			-108,
    			-155
    		],
    		[
    			39,
    			-587
    		],
    		[
    			188,
    			-178
    		],
    		[
    			152,
    			186
    		],
    		[
    			82,
    			-307
    		],
    		[
    			-255,
    			-183
    		],
    		[
    			-223,
    			-367
    		],
    		[
    			-41,
    			-595
    		],
    		[
    			-66,
    			-316
    		],
    		[
    			-262,
    			-2
    		],
    		[
    			-218,
    			-302
    		],
    		[
    			-80,
    			-443
    		],
    		[
    			273,
    			-433
    		],
    		[
    			266,
    			-119
    		],
    		[
    			-96,
    			-531
    		],
    		[
    			-328,
    			-333
    		],
    		[
    			-180,
    			-692
    		],
    		[
    			-254,
    			-234
    		],
    		[
    			-113,
    			-276
    		],
    		[
    			89,
    			-614
    		],
    		[
    			185,
    			-342
    		],
    		[
    			-117,
    			30
    		]
    	],
    	[
    		[
    			30952,
    			19680
    		],
    		[
    			-257,
    			93
    		],
    		[
    			-672,
    			79
    		],
    		[
    			-115,
    			344
    		],
    		[
    			6,
    			443
    		],
    		[
    			-185,
    			-38
    		],
    		[
    			-98,
    			214
    		],
    		[
    			-24,
    			626
    		],
    		[
    			213,
    			260
    		],
    		[
    			88,
    			375
    		],
    		[
    			-33,
    			299
    		],
    		[
    			148,
    			504
    		],
    		[
    			101,
    			782
    		],
    		[
    			-30,
    			347
    		],
    		[
    			122,
    			112
    		],
    		[
    			-30,
    			223
    		],
    		[
    			-129,
    			118
    		],
    		[
    			92,
    			248
    		],
    		[
    			-126,
    			224
    		],
    		[
    			-65,
    			682
    		],
    		[
    			112,
    			120
    		],
    		[
    			-47,
    			720
    		],
    		[
    			65,
    			605
    		],
    		[
    			75,
    			527
    		],
    		[
    			166,
    			215
    		],
    		[
    			-84,
    			576
    		],
    		[
    			-1,
    			543
    		],
    		[
    			210,
    			386
    		],
    		[
    			-7,
    			494
    		],
    		[
    			159,
    			576
    		],
    		[
    			1,
    			544
    		],
    		[
    			-72,
    			108
    		],
    		[
    			-128,
    			1020
    		],
    		[
    			171,
    			607
    		],
    		[
    			-27,
    			572
    		],
    		[
    			100,
    			537
    		],
    		[
    			182,
    			555
    		],
    		[
    			196,
    			367
    		],
    		[
    			-83,
    			232
    		],
    		[
    			58,
    			190
    		],
    		[
    			-9,
    			985
    		],
    		[
    			302,
    			291
    		],
    		[
    			96,
    			614
    		],
    		[
    			-34,
    			148
    		]
    	],
    	[
    		[
    			31359,
    			37147
    		],
    		[
    			231,
    			534
    		],
    		[
    			364,
    			-144
    		],
    		[
    			163,
    			-427
    		],
    		[
    			109,
    			475
    		],
    		[
    			316,
    			-24
    		],
    		[
    			45,
    			-127
    		]
    	],
    	[
    		[
    			62106,
    			74858
    		],
    		[
    			386,
    			92
    		]
    	],
    	[
    		[
    			62492,
    			74950
    		],
    		[
    			57,
    			-155
    		],
    		[
    			106,
    			-103
    		],
    		[
    			-56,
    			-148
    		],
    		[
    			148,
    			-202
    		],
    		[
    			-78,
    			-189
    		],
    		[
    			118,
    			-160
    		],
    		[
    			124,
    			-97
    		],
    		[
    			7,
    			-410
    		]
    	],
    	[
    		[
    			62918,
    			73486
    		],
    		[
    			-101,
    			-17
    		]
    	],
    	[
    		[
    			62817,
    			73469
    		],
    		[
    			-113,
    			342
    		],
    		[
    			1,
    			91
    		],
    		[
    			-123,
    			-2
    		],
    		[
    			-82,
    			159
    		],
    		[
    			-58,
    			-16
    		]
    	],
    	[
    		[
    			62442,
    			74043
    		],
    		[
    			-109,
    			172
    		],
    		[
    			-207,
    			147
    		],
    		[
    			27,
    			288
    		],
    		[
    			-47,
    			208
    		]
    	],
    	[
    		[
    			33452,
    			3290
    		],
    		[
    			-82,
    			-301
    		],
    		[
    			-81,
    			-266
    		],
    		[
    			-582,
    			81
    		],
    		[
    			-621,
    			-35
    		],
    		[
    			-348,
    			197
    		],
    		[
    			0,
    			23
    		],
    		[
    			-152,
    			174
    		],
    		[
    			625,
    			-23
    		],
    		[
    			599,
    			-58
    		],
    		[
    			207,
    			243
    		],
    		[
    			147,
    			208
    		],
    		[
    			288,
    			-243
    		]
    	],
    	[
    		[
    			5775,
    			3611
    		],
    		[
    			-533,
    			-81
    		],
    		[
    			-364,
    			208
    		],
    		[
    			-163,
    			209
    		],
    		[
    			-11,
    			35
    		],
    		[
    			-180,
    			162
    		],
    		[
    			169,
    			220
    		],
    		[
    			517,
    			-93
    		],
    		[
    			277,
    			-185
    		],
    		[
    			212,
    			-209
    		],
    		[
    			76,
    			-266
    		]
    	],
    	[
    		[
    			37457,
    			4468
    		],
    		[
    			342,
    			-255
    		],
    		[
    			120,
    			-359
    		],
    		[
    			33,
    			-254
    		],
    		[
    			11,
    			-301
    		],
    		[
    			-430,
    			-186
    		],
    		[
    			-452,
    			-150
    		],
    		[
    			-522,
    			-139
    		],
    		[
    			-582,
    			-116
    		],
    		[
    			-658,
    			35
    		],
    		[
    			-365,
    			197
    		],
    		[
    			49,
    			243
    		],
    		[
    			593,
    			162
    		],
    		[
    			239,
    			197
    		],
    		[
    			174,
    			254
    		],
    		[
    			126,
    			220
    		],
    		[
    			168,
    			209
    		],
    		[
    			180,
    			243
    		],
    		[
    			141,
    			0
    		],
    		[
    			414,
    			127
    		],
    		[
    			419,
    			-127
    		]
    	],
    	[
    		[
    			16330,
    			7154
    		],
    		[
    			359,
    			-93
    		],
    		[
    			332,
    			104
    		],
    		[
    			-158,
    			-208
    		],
    		[
    			-261,
    			-151
    		],
    		[
    			-386,
    			47
    		],
    		[
    			-278,
    			208
    		],
    		[
    			60,
    			197
    		],
    		[
    			332,
    			-104
    		]
    	],
    	[
    		[
    			15122,
    			7165
    		],
    		[
    			425,
    			-231
    		],
    		[
    			-164,
    			23
    		],
    		[
    			-359,
    			58
    		],
    		[
    			-381,
    			162
    		],
    		[
    			202,
    			127
    		],
    		[
    			277,
    			-139
    		]
    	],
    	[
    		[
    			22505,
    			8080
    		],
    		[
    			305,
    			-81
    		],
    		[
    			304,
    			69
    		],
    		[
    			163,
    			-335
    		],
    		[
    			-217,
    			46
    		],
    		[
    			-337,
    			-23
    		],
    		[
    			-343,
    			23
    		],
    		[
    			-376,
    			-35
    		],
    		[
    			-283,
    			116
    		],
    		[
    			-146,
    			243
    		],
    		[
    			174,
    			104
    		],
    		[
    			353,
    			-81
    		],
    		[
    			403,
    			-46
    		]
    	],
    	[
    		[
    			30985,
    			8657
    		],
    		[
    			33,
    			-266
    		],
    		[
    			-49,
    			-231
    		],
    		[
    			-76,
    			-220
    		],
    		[
    			-326,
    			-81
    		],
    		[
    			-311,
    			-116
    		],
    		[
    			-364,
    			11
    		],
    		[
    			136,
    			232
    		],
    		[
    			-327,
    			-81
    		],
    		[
    			-310,
    			-81
    		],
    		[
    			-212,
    			174
    		],
    		[
    			-16,
    			243
    		],
    		[
    			305,
    			231
    		],
    		[
    			190,
    			70
    		],
    		[
    			321,
    			-23
    		],
    		[
    			82,
    			301
    		],
    		[
    			16,
    			219
    		],
    		[
    			-6,
    			475
    		],
    		[
    			158,
    			278
    		],
    		[
    			256,
    			93
    		],
    		[
    			147,
    			-220
    		],
    		[
    			65,
    			-220
    		],
    		[
    			120,
    			-267
    		],
    		[
    			92,
    			-254
    		],
    		[
    			76,
    			-267
    		]
    	],
    	[
    		[
    			0,
    			529
    		],
    		[
    			16,
    			-5
    		],
    		[
    			245,
    			344
    		],
    		[
    			501,
    			-185
    		],
    		[
    			32,
    			21
    		],
    		[
    			294,
    			188
    		],
    		[
    			38,
    			-7
    		],
    		[
    			32,
    			-4
    		],
    		[
    			402,
    			-246
    		],
    		[
    			352,
    			246
    		],
    		[
    			63,
    			34
    		],
    		[
    			816,
    			104
    		],
    		[
    			265,
    			-138
    		],
    		[
    			130,
    			-71
    		],
    		[
    			419,
    			-196
    		],
    		[
    			789,
    			-151
    		],
    		[
    			625,
    			-185
    		],
    		[
    			1072,
    			-139
    		],
    		[
    			800,
    			162
    		],
    		[
    			1181,
    			-116
    		],
    		[
    			669,
    			-185
    		],
    		[
    			734,
    			174
    		],
    		[
    			773,
    			162
    		],
    		[
    			60,
    			278
    		],
    		[
    			-1094,
    			23
    		],
    		[
    			-898,
    			139
    		],
    		[
    			-234,
    			231
    		],
    		[
    			-745,
    			128
    		],
    		[
    			49,
    			266
    		],
    		[
    			103,
    			243
    		],
    		[
    			104,
    			220
    		],
    		[
    			-55,
    			243
    		],
    		[
    			-462,
    			162
    		],
    		[
    			-212,
    			209
    		],
    		[
    			-430,
    			185
    		],
    		[
    			675,
    			-35
    		],
    		[
    			642,
    			93
    		],
    		[
    			402,
    			-197
    		],
    		[
    			495,
    			173
    		],
    		[
    			457,
    			220
    		],
    		[
    			223,
    			197
    		],
    		[
    			-98,
    			243
    		],
    		[
    			-359,
    			162
    		],
    		[
    			-408,
    			174
    		],
    		[
    			-571,
    			35
    		],
    		[
    			-500,
    			81
    		],
    		[
    			-539,
    			58
    		],
    		[
    			-180,
    			220
    		],
    		[
    			-359,
    			185
    		],
    		[
    			-217,
    			208
    		],
    		[
    			-87,
    			672
    		],
    		[
    			136,
    			-58
    		],
    		[
    			250,
    			-185
    		],
    		[
    			457,
    			58
    		],
    		[
    			441,
    			81
    		],
    		[
    			228,
    			-255
    		],
    		[
    			441,
    			58
    		],
    		[
    			370,
    			127
    		],
    		[
    			348,
    			162
    		],
    		[
    			315,
    			197
    		],
    		[
    			419,
    			58
    		],
    		[
    			-11,
    			220
    		],
    		[
    			-97,
    			220
    		],
    		[
    			81,
    			208
    		],
    		[
    			359,
    			104
    		],
    		[
    			163,
    			-196
    		],
    		[
    			425,
    			115
    		],
    		[
    			321,
    			151
    		],
    		[
    			397,
    			12
    		],
    		[
    			375,
    			57
    		],
    		[
    			376,
    			139
    		],
    		[
    			299,
    			128
    		],
    		[
    			337,
    			127
    		],
    		[
    			218,
    			-35
    		],
    		[
    			190,
    			-46
    		],
    		[
    			414,
    			81
    		],
    		[
    			370,
    			-104
    		],
    		[
    			381,
    			11
    		],
    		[
    			364,
    			81
    		],
    		[
    			375,
    			-57
    		],
    		[
    			414,
    			-58
    		],
    		[
    			386,
    			23
    		],
    		[
    			403,
    			-12
    		],
    		[
    			413,
    			-11
    		],
    		[
    			381,
    			23
    		],
    		[
    			283,
    			174
    		],
    		[
    			337,
    			92
    		],
    		[
    			349,
    			-127
    		],
    		[
    			331,
    			104
    		],
    		[
    			300,
    			208
    		],
    		[
    			179,
    			-185
    		],
    		[
    			98,
    			-208
    		],
    		[
    			180,
    			-197
    		],
    		[
    			288,
    			174
    		],
    		[
    			332,
    			-220
    		],
    		[
    			375,
    			-70
    		],
    		[
    			321,
    			-162
    		],
    		[
    			392,
    			35
    		],
    		[
    			354,
    			104
    		],
    		[
    			418,
    			-23
    		],
    		[
    			376,
    			-81
    		],
    		[
    			381,
    			-104
    		],
    		[
    			147,
    			254
    		],
    		[
    			-180,
    			197
    		],
    		[
    			-136,
    			209
    		],
    		[
    			-359,
    			46
    		],
    		[
    			-158,
    			220
    		],
    		[
    			-60,
    			220
    		],
    		[
    			-98,
    			440
    		],
    		[
    			213,
    			-81
    		],
    		[
    			364,
    			-35
    		],
    		[
    			359,
    			35
    		],
    		[
    			327,
    			-93
    		],
    		[
    			283,
    			-174
    		],
    		[
    			119,
    			-208
    		],
    		[
    			376,
    			-35
    		],
    		[
    			359,
    			81
    		],
    		[
    			381,
    			116
    		],
    		[
    			342,
    			70
    		],
    		[
    			283,
    			-139
    		],
    		[
    			370,
    			46
    		],
    		[
    			239,
    			451
    		],
    		[
    			224,
    			-266
    		],
    		[
    			321,
    			-104
    		],
    		[
    			348,
    			58
    		],
    		[
    			228,
    			-232
    		],
    		[
    			365,
    			-23
    		],
    		[
    			337,
    			-69
    		],
    		[
    			332,
    			-128
    		],
    		[
    			218,
    			220
    		],
    		[
    			108,
    			209
    		],
    		[
    			278,
    			-232
    		],
    		[
    			381,
    			58
    		],
    		[
    			283,
    			-127
    		],
    		[
    			190,
    			-197
    		],
    		[
    			370,
    			58
    		],
    		[
    			288,
    			127
    		],
    		[
    			283,
    			151
    		],
    		[
    			337,
    			81
    		],
    		[
    			392,
    			69
    		],
    		[
    			354,
    			81
    		],
    		[
    			272,
    			127
    		],
    		[
    			163,
    			186
    		],
    		[
    			65,
    			254
    		],
    		[
    			-32,
    			244
    		],
    		[
    			-87,
    			231
    		],
    		[
    			-98,
    			232
    		],
    		[
    			-87,
    			231
    		],
    		[
    			-71,
    			209
    		],
    		[
    			-16,
    			231
    		],
    		[
    			27,
    			232
    		],
    		[
    			130,
    			220
    		],
    		[
    			109,
    			243
    		],
    		[
    			44,
    			231
    		],
    		[
    			-55,
    			255
    		],
    		[
    			-32,
    			232
    		],
    		[
    			136,
    			266
    		],
    		[
    			152,
    			173
    		],
    		[
    			180,
    			220
    		],
    		[
    			190,
    			186
    		],
    		[
    			223,
    			173
    		],
    		[
    			109,
    			255
    		],
    		[
    			152,
    			162
    		],
    		[
    			174,
    			151
    		],
    		[
    			267,
    			34
    		],
    		[
    			174,
    			186
    		],
    		[
    			196,
    			115
    		],
    		[
    			228,
    			70
    		],
    		[
    			202,
    			150
    		],
    		[
    			157,
    			186
    		],
    		[
    			218,
    			69
    		],
    		[
    			163,
    			-151
    		],
    		[
    			-103,
    			-196
    		],
    		[
    			-283,
    			-174
    		],
    		[
    			-120,
    			-127
    		],
    		[
    			-206,
    			92
    		],
    		[
    			-229,
    			-58
    		],
    		[
    			-190,
    			-139
    		],
    		[
    			-202,
    			-150
    		],
    		[
    			-136,
    			-174
    		],
    		[
    			-38,
    			-231
    		],
    		[
    			17,
    			-220
    		],
    		[
    			130,
    			-197
    		],
    		[
    			-190,
    			-139
    		],
    		[
    			-261,
    			-46
    		],
    		[
    			-153,
    			-197
    		],
    		[
    			-163,
    			-185
    		],
    		[
    			-174,
    			-255
    		],
    		[
    			-44,
    			-220
    		],
    		[
    			98,
    			-243
    		],
    		[
    			147,
    			-185
    		],
    		[
    			229,
    			-139
    		],
    		[
    			212,
    			-185
    		],
    		[
    			114,
    			-232
    		],
    		[
    			60,
    			-220
    		],
    		[
    			82,
    			-232
    		],
    		[
    			130,
    			-196
    		],
    		[
    			82,
    			-220
    		],
    		[
    			38,
    			-544
    		],
    		[
    			81,
    			-220
    		],
    		[
    			22,
    			-232
    		],
    		[
    			87,
    			-231
    		],
    		[
    			-38,
    			-313
    		],
    		[
    			-152,
    			-243
    		],
    		[
    			-163,
    			-197
    		],
    		[
    			-370,
    			-81
    		],
    		[
    			-125,
    			-208
    		],
    		[
    			-169,
    			-197
    		],
    		[
    			-419,
    			-220
    		],
    		[
    			-370,
    			-93
    		],
    		[
    			-348,
    			-127
    		],
    		[
    			-376,
    			-128
    		],
    		[
    			-223,
    			-243
    		],
    		[
    			-446,
    			-23
    		],
    		[
    			-489,
    			23
    		],
    		[
    			-441,
    			-46
    		],
    		[
    			-468,
    			0
    		],
    		[
    			87,
    			-232
    		],
    		[
    			424,
    			-104
    		],
    		[
    			311,
    			-162
    		],
    		[
    			174,
    			-208
    		],
    		[
    			-310,
    			-185
    		],
    		[
    			-479,
    			58
    		],
    		[
    			-397,
    			-151
    		],
    		[
    			-17,
    			-243
    		],
    		[
    			-11,
    			-232
    		],
    		[
    			327,
    			-196
    		],
    		[
    			60,
    			-220
    		],
    		[
    			353,
    			-220
    		],
    		[
    			588,
    			-93
    		],
    		[
    			500,
    			-162
    		],
    		[
    			398,
    			-185
    		],
    		[
    			506,
    			-186
    		],
    		[
    			690,
    			-92
    		],
    		[
    			681,
    			-162
    		],
    		[
    			473,
    			-174
    		],
    		[
    			517,
    			-197
    		],
    		[
    			272,
    			-278
    		],
    		[
    			136,
    			-220
    		],
    		[
    			337,
    			209
    		],
    		[
    			457,
    			173
    		],
    		[
    			484,
    			186
    		],
    		[
    			577,
    			150
    		],
    		[
    			495,
    			162
    		],
    		[
    			691,
    			12
    		],
    		[
    			680,
    			-81
    		],
    		[
    			560,
    			-139
    		],
    		[
    			180,
    			255
    		],
    		[
    			386,
    			173
    		],
    		[
    			702,
    			12
    		],
    		[
    			550,
    			127
    		],
    		[
    			522,
    			128
    		],
    		[
    			577,
    			81
    		],
    		[
    			614,
    			104
    		],
    		[
    			430,
    			150
    		],
    		[
    			-196,
    			209
    		],
    		[
    			-119,
    			208
    		],
    		[
    			0,
    			220
    		],
    		[
    			-539,
    			-23
    		],
    		[
    			-571,
    			-93
    		],
    		[
    			-544,
    			0
    		],
    		[
    			-77,
    			220
    		],
    		[
    			39,
    			440
    		],
    		[
    			125,
    			128
    		],
    		[
    			397,
    			138
    		],
    		[
    			468,
    			139
    		],
    		[
    			337,
    			174
    		],
    		[
    			337,
    			174
    		],
    		[
    			251,
    			231
    		],
    		[
    			380,
    			104
    		],
    		[
    			376,
    			81
    		],
    		[
    			190,
    			47
    		],
    		[
    			430,
    			23
    		],
    		[
    			408,
    			81
    		],
    		[
    			343,
    			116
    		],
    		[
    			337,
    			139
    		],
    		[
    			305,
    			139
    		],
    		[
    			386,
    			185
    		],
    		[
    			245,
    			197
    		],
    		[
    			261,
    			173
    		],
    		[
    			82,
    			232
    		],
    		[
    			-294,
    			139
    		],
    		[
    			98,
    			243
    		],
    		[
    			185,
    			185
    		],
    		[
    			288,
    			116
    		],
    		[
    			305,
    			139
    		],
    		[
    			283,
    			185
    		],
    		[
    			217,
    			232
    		],
    		[
    			136,
    			277
    		],
    		[
    			202,
    			163
    		],
    		[
    			331,
    			-35
    		],
    		[
    			136,
    			-197
    		],
    		[
    			332,
    			-23
    		],
    		[
    			11,
    			220
    		],
    		[
    			142,
    			231
    		],
    		[
    			299,
    			-58
    		],
    		[
    			71,
    			-220
    		],
    		[
    			331,
    			-34
    		],
    		[
    			360,
    			104
    		],
    		[
    			348,
    			69
    		],
    		[
    			315,
    			-34
    		],
    		[
    			120,
    			-243
    		],
    		[
    			305,
    			196
    		],
    		[
    			283,
    			105
    		],
    		[
    			315,
    			81
    		],
    		[
    			310,
    			81
    		],
    		[
    			283,
    			139
    		],
    		[
    			310,
    			92
    		],
    		[
    			240,
    			128
    		],
    		[
    			168,
    			208
    		],
    		[
    			207,
    			-151
    		],
    		[
    			288,
    			81
    		],
    		[
    			202,
    			-277
    		],
    		[
    			157,
    			-209
    		],
    		[
    			316,
    			116
    		],
    		[
    			125,
    			232
    		],
    		[
    			283,
    			162
    		],
    		[
    			365,
    			-35
    		],
    		[
    			108,
    			-220
    		],
    		[
    			229,
    			220
    		],
    		[
    			299,
    			69
    		],
    		[
    			326,
    			23
    		],
    		[
    			294,
    			-11
    		],
    		[
    			310,
    			-70
    		],
    		[
    			300,
    			-34
    		],
    		[
    			130,
    			-197
    		],
    		[
    			180,
    			-174
    		],
    		[
    			304,
    			104
    		],
    		[
    			327,
    			24
    		],
    		[
    			315,
    			0
    		],
    		[
    			310,
    			11
    		],
    		[
    			278,
    			81
    		],
    		[
    			294,
    			70
    		],
    		[
    			245,
    			162
    		],
    		[
    			261,
    			104
    		],
    		[
    			283,
    			58
    		],
    		[
    			212,
    			162
    		],
    		[
    			152,
    			324
    		],
    		[
    			158,
    			197
    		],
    		[
    			288,
    			-93
    		],
    		[
    			109,
    			-208
    		],
    		[
    			239,
    			-139
    		],
    		[
    			289,
    			46
    		],
    		[
    			196,
    			-208
    		],
    		[
    			206,
    			-151
    		],
    		[
    			283,
    			139
    		],
    		[
    			98,
    			255
    		],
    		[
    			250,
    			104
    		],
    		[
    			289,
    			197
    		],
    		[
    			272,
    			81
    		],
    		[
    			326,
    			116
    		],
    		[
    			218,
    			127
    		],
    		[
    			228,
    			139
    		],
    		[
    			218,
    			127
    		],
    		[
    			261,
    			-69
    		],
    		[
    			250,
    			208
    		],
    		[
    			180,
    			162
    		],
    		[
    			261,
    			-11
    		],
    		[
    			229,
    			139
    		],
    		[
    			54,
    			208
    		],
    		[
    			234,
    			162
    		],
    		[
    			228,
    			116
    		],
    		[
    			278,
    			93
    		],
    		[
    			256,
    			46
    		],
    		[
    			244,
    			-35
    		],
    		[
    			262,
    			-58
    		],
    		[
    			223,
    			-162
    		],
    		[
    			27,
    			-254
    		],
    		[
    			245,
    			-197
    		],
    		[
    			168,
    			-162
    		],
    		[
    			332,
    			-70
    		],
    		[
    			185,
    			-162
    		],
    		[
    			229,
    			-162
    		],
    		[
    			266,
    			-35
    		],
    		[
    			223,
    			116
    		],
    		[
    			240,
    			243
    		],
    		[
    			261,
    			-127
    		],
    		[
    			272,
    			-70
    		],
    		[
    			261,
    			-69
    		],
    		[
    			272,
    			-46
    		],
    		[
    			277,
    			0
    		],
    		[
    			229,
    			-614
    		],
    		[
    			-11,
    			-150
    		],
    		[
    			-33,
    			-267
    		],
    		[
    			-266,
    			-150
    		],
    		[
    			-218,
    			-220
    		],
    		[
    			38,
    			-232
    		],
    		[
    			310,
    			12
    		],
    		[
    			-38,
    			-232
    		],
    		[
    			-141,
    			-220
    		],
    		[
    			-131,
    			-243
    		],
    		[
    			212,
    			-185
    		],
    		[
    			321,
    			-58
    		],
    		[
    			321,
    			104
    		],
    		[
    			153,
    			232
    		],
    		[
    			92,
    			220
    		],
    		[
    			153,
    			185
    		],
    		[
    			174,
    			174
    		],
    		[
    			70,
    			208
    		],
    		[
    			147,
    			289
    		],
    		[
    			174,
    			58
    		],
    		[
    			316,
    			24
    		],
    		[
    			277,
    			69
    		],
    		[
    			283,
    			93
    		],
    		[
    			136,
    			231
    		],
    		[
    			82,
    			220
    		],
    		[
    			190,
    			220
    		],
    		[
    			272,
    			151
    		],
    		[
    			234,
    			115
    		],
    		[
    			153,
    			197
    		],
    		[
    			157,
    			104
    		],
    		[
    			202,
    			93
    		],
    		[
    			277,
    			-58
    		],
    		[
    			250,
    			58
    		],
    		[
    			272,
    			69
    		],
    		[
    			305,
    			-34
    		],
    		[
    			201,
    			162
    		],
    		[
    			142,
    			393
    		],
    		[
    			103,
    			-162
    		],
    		[
    			131,
    			-278
    		],
    		[
    			234,
    			-115
    		],
    		[
    			266,
    			-47
    		],
    		[
    			267,
    			70
    		],
    		[
    			283,
    			-46
    		],
    		[
    			261,
    			-12
    		],
    		[
    			174,
    			58
    		],
    		[
    			234,
    			-35
    		],
    		[
    			212,
    			-127
    		],
    		[
    			250,
    			81
    		],
    		[
    			300,
    			0
    		],
    		[
    			255,
    			81
    		],
    		[
    			289,
    			-81
    		],
    		[
    			185,
    			197
    		],
    		[
    			141,
    			196
    		],
    		[
    			191,
    			163
    		],
    		[
    			348,
    			439
    		],
    		[
    			179,
    			-81
    		],
    		[
    			212,
    			-162
    		],
    		[
    			185,
    			-208
    		],
    		[
    			354,
    			-359
    		],
    		[
    			272,
    			-12
    		],
    		[
    			256,
    			0
    		],
    		[
    			299,
    			70
    		],
    		[
    			299,
    			81
    		],
    		[
    			229,
    			162
    		],
    		[
    			190,
    			174
    		],
    		[
    			310,
    			23
    		],
    		[
    			207,
    			127
    		],
    		[
    			218,
    			-116
    		],
    		[
    			141,
    			-185
    		],
    		[
    			196,
    			-185
    		],
    		[
    			305,
    			23
    		],
    		[
    			190,
    			-150
    		],
    		[
    			332,
    			-151
    		],
    		[
    			348,
    			-58
    		],
    		[
    			288,
    			47
    		],
    		[
    			218,
    			185
    		],
    		[
    			185,
    			185
    		],
    		[
    			250,
    			46
    		],
    		[
    			251,
    			-81
    		],
    		[
    			288,
    			-58
    		],
    		[
    			261,
    			93
    		],
    		[
    			250,
    			0
    		],
    		[
    			245,
    			-58
    		],
    		[
    			256,
    			-58
    		],
    		[
    			250,
    			104
    		],
    		[
    			299,
    			93
    		],
    		[
    			283,
    			23
    		],
    		[
    			316,
    			0
    		],
    		[
    			255,
    			58
    		],
    		[
    			251,
    			46
    		],
    		[
    			76,
    			290
    		],
    		[
    			11,
    			243
    		],
    		[
    			174,
    			-162
    		],
    		[
    			49,
    			-266
    		],
    		[
    			92,
    			-244
    		],
    		[
    			115,
    			-196
    		],
    		[
    			234,
    			-105
    		],
    		[
    			315,
    			35
    		],
    		[
    			365,
    			12
    		],
    		[
    			250,
    			35
    		],
    		[
    			364,
    			0
    		],
    		[
    			262,
    			11
    		],
    		[
    			364,
    			-23
    		],
    		[
    			310,
    			-46
    		],
    		[
    			196,
    			-186
    		],
    		[
    			-54,
    			-220
    		],
    		[
    			179,
    			-173
    		],
    		[
    			299,
    			-139
    		],
    		[
    			310,
    			-151
    		],
    		[
    			360,
    			-104
    		],
    		[
    			375,
    			-92
    		],
    		[
    			283,
    			-93
    		],
    		[
    			315,
    			-12
    		],
    		[
    			180,
    			197
    		],
    		[
    			245,
    			-162
    		],
    		[
    			212,
    			-185
    		],
    		[
    			245,
    			-139
    		],
    		[
    			337,
    			-58
    		],
    		[
    			321,
    			-69
    		],
    		[
    			136,
    			-232
    		],
    		[
    			316,
    			-139
    		],
    		[
    			212,
    			-208
    		],
    		[
    			310,
    			-93
    		],
    		[
    			321,
    			12
    		],
    		[
    			299,
    			-35
    		],
    		[
    			332,
    			12
    		],
    		[
    			332,
    			-47
    		],
    		[
    			310,
    			-81
    		],
    		[
    			288,
    			-139
    		],
    		[
    			289,
    			-116
    		],
    		[
    			195,
    			-173
    		],
    		[
    			-32,
    			-232
    		],
    		[
    			-147,
    			-208
    		],
    		[
    			-125,
    			-266
    		],
    		[
    			-98,
    			-209
    		],
    		[
    			-131,
    			-243
    		],
    		[
    			-364,
    			-93
    		],
    		[
    			-163,
    			-208
    		],
    		[
    			-360,
    			-127
    		],
    		[
    			-125,
    			-232
    		],
    		[
    			-190,
    			-220
    		],
    		[
    			-201,
    			-185
    		],
    		[
    			-115,
    			-243
    		],
    		[
    			-70,
    			-220
    		],
    		[
    			-28,
    			-266
    		],
    		[
    			6,
    			-220
    		],
    		[
    			158,
    			-232
    		],
    		[
    			60,
    			-220
    		],
    		[
    			130,
    			-208
    		],
    		[
    			517,
    			-81
    		],
    		[
    			109,
    			-255
    		],
    		[
    			-501,
    			-93
    		],
    		[
    			-424,
    			-127
    		],
    		[
    			-528,
    			-23
    		],
    		[
    			-234,
    			-336
    		],
    		[
    			-49,
    			-278
    		],
    		[
    			-119,
    			-220
    		],
    		[
    			-147,
    			-220
    		],
    		[
    			370,
    			-196
    		],
    		[
    			141,
    			-244
    		],
    		[
    			239,
    			-219
    		],
    		[
    			338,
    			-197
    		],
    		[
    			386,
    			-186
    		],
    		[
    			419,
    			-185
    		],
    		[
    			636,
    			-185
    		],
    		[
    			142,
    			-289
    		],
    		[
    			800,
    			-128
    		],
    		[
    			53,
    			-45
    		],
    		[
    			208,
    			-175
    		],
    		[
    			767,
    			151
    		],
    		[
    			636,
    			-186
    		],
    		[
    			-99520,
    			-142
    		]
    	],
    	[
    		[
    			69148,
    			21851
    		],
    		[
    			179,
    			-186
    		],
    		[
    			263,
    			-74
    		],
    		[
    			9,
    			-112
    		],
    		[
    			-77,
    			-269
    		],
    		[
    			-427,
    			-38
    		],
    		[
    			-7,
    			314
    		],
    		[
    			41,
    			244
    		],
    		[
    			19,
    			121
    		]
    	],
    	[
    		[
    			90387,
    			26479
    		],
    		[
    			269,
    			-204
    		],
    		[
    			151,
    			81
    		],
    		[
    			217,
    			113
    		],
    		[
    			166,
    			-39
    		],
    		[
    			20,
    			-702
    		],
    		[
    			-95,
    			-203
    		],
    		[
    			-29,
    			-476
    		],
    		[
    			-97,
    			162
    		],
    		[
    			-193,
    			-412
    		],
    		[
    			-57,
    			32
    		],
    		[
    			-171,
    			19
    		],
    		[
    			-171,
    			505
    		],
    		[
    			-38,
    			390
    		],
    		[
    			-160,
    			515
    		],
    		[
    			7,
    			271
    		],
    		[
    			181,
    			-52
    		]
    	],
    	[
    		[
    			89877,
    			42448
    		],
    		[
    			100,
    			-464
    		],
    		[
    			179,
    			223
    		],
    		[
    			92,
    			-250
    		],
    		[
    			133,
    			-231
    		],
    		[
    			-29,
    			-262
    		],
    		[
    			60,
    			-506
    		],
    		[
    			42,
    			-295
    		],
    		[
    			70,
    			-72
    		],
    		[
    			75,
    			-505
    		],
    		[
    			-27,
    			-307
    		],
    		[
    			90,
    			-400
    		],
    		[
    			301,
    			-309
    		],
    		[
    			197,
    			-281
    		],
    		[
    			186,
    			-257
    		],
    		[
    			-37,
    			-143
    		],
    		[
    			159,
    			-371
    		],
    		[
    			108,
    			-639
    		],
    		[
    			111,
    			130
    		],
    		[
    			113,
    			-256
    		],
    		[
    			68,
    			91
    		],
    		[
    			48,
    			-626
    		],
    		[
    			197,
    			-363
    		],
    		[
    			129,
    			-226
    		],
    		[
    			217,
    			-478
    		],
    		[
    			78,
    			-475
    		],
    		[
    			7,
    			-337
    		],
    		[
    			-19,
    			-365
    		],
    		[
    			132,
    			-502
    		],
    		[
    			-16,
    			-523
    		],
    		[
    			-48,
    			-274
    		],
    		[
    			-75,
    			-527
    		],
    		[
    			6,
    			-339
    		],
    		[
    			-55,
    			-423
    		],
    		[
    			-123,
    			-538
    		],
    		[
    			-205,
    			-290
    		],
    		[
    			-102,
    			-458
    		],
    		[
    			-93,
    			-292
    		],
    		[
    			-82,
    			-510
    		],
    		[
    			-107,
    			-294
    		],
    		[
    			-70,
    			-442
    		],
    		[
    			-36,
    			-407
    		],
    		[
    			14,
    			-187
    		],
    		[
    			-159,
    			-205
    		],
    		[
    			-311,
    			-22
    		],
    		[
    			-257,
    			-242
    		],
    		[
    			-127,
    			-229
    		],
    		[
    			-168,
    			-254
    		],
    		[
    			-230,
    			262
    		],
    		[
    			-170,
    			104
    		],
    		[
    			43,
    			308
    		],
    		[
    			-152,
    			-112
    		],
    		[
    			-243,
    			-428
    		],
    		[
    			-240,
    			160
    		],
    		[
    			-158,
    			94
    		],
    		[
    			-159,
    			42
    		],
    		[
    			-269,
    			171
    		],
    		[
    			-179,
    			364
    		],
    		[
    			-52,
    			449
    		],
    		[
    			-64,
    			298
    		],
    		[
    			-137,
    			240
    		],
    		[
    			-267,
    			71
    		],
    		[
    			91,
    			287
    		],
    		[
    			-67,
    			438
    		],
    		[
    			-136,
    			-408
    		],
    		[
    			-247,
    			-109
    		],
    		[
    			146,
    			327
    		],
    		[
    			42,
    			341
    		],
    		[
    			107,
    			289
    		],
    		[
    			-22,
    			438
    		],
    		[
    			-226,
    			-504
    		],
    		[
    			-174,
    			-202
    		],
    		[
    			-106,
    			-470
    		],
    		[
    			-217,
    			243
    		],
    		[
    			9,
    			313
    		],
    		[
    			-174,
    			429
    		],
    		[
    			-147,
    			221
    		],
    		[
    			52,
    			137
    		],
    		[
    			-356,
    			358
    		],
    		[
    			-195,
    			17
    		],
    		[
    			-267,
    			287
    		],
    		[
    			-498,
    			-56
    		],
    		[
    			-359,
    			-211
    		],
    		[
    			-317,
    			-197
    		],
    		[
    			-265,
    			39
    		],
    		[
    			-294,
    			-303
    		],
    		[
    			-241,
    			-137
    		],
    		[
    			-53,
    			-309
    		],
    		[
    			-103,
    			-240
    		],
    		[
    			-236,
    			-15
    		],
    		[
    			-174,
    			-52
    		],
    		[
    			-246,
    			107
    		],
    		[
    			-199,
    			-64
    		],
    		[
    			-191,
    			-27
    		],
    		[
    			-165,
    			-315
    		],
    		[
    			-81,
    			26
    		],
    		[
    			-140,
    			-167
    		],
    		[
    			-133,
    			-187
    		],
    		[
    			-203,
    			23
    		],
    		[
    			-186,
    			0
    		],
    		[
    			-295,
    			377
    		],
    		[
    			-149,
    			113
    		],
    		[
    			6,
    			338
    		],
    		[
    			138,
    			81
    		],
    		[
    			47,
    			134
    		],
    		[
    			-10,
    			212
    		],
    		[
    			34,
    			411
    		],
    		[
    			-31,
    			350
    		],
    		[
    			-147,
    			598
    		],
    		[
    			-45,
    			337
    		],
    		[
    			12,
    			336
    		],
    		[
    			-111,
    			385
    		],
    		[
    			-7,
    			174
    		],
    		[
    			-123,
    			235
    		],
    		[
    			-35,
    			463
    		],
    		[
    			-158,
    			467
    		],
    		[
    			-39,
    			252
    		],
    		[
    			122,
    			-255
    		],
    		[
    			-93,
    			548
    		],
    		[
    			137,
    			-171
    		],
    		[
    			83,
    			-229
    		],
    		[
    			-5,
    			303
    		],
    		[
    			-138,
    			465
    		],
    		[
    			-26,
    			186
    		],
    		[
    			-65,
    			177
    		],
    		[
    			31,
    			341
    		],
    		[
    			56,
    			146
    		],
    		[
    			38,
    			295
    		],
    		[
    			-29,
    			346
    		],
    		[
    			114,
    			425
    		],
    		[
    			21,
    			-450
    		],
    		[
    			118,
    			406
    		],
    		[
    			225,
    			198
    		],
    		[
    			136,
    			252
    		],
    		[
    			212,
    			217
    		],
    		[
    			126,
    			46
    		],
    		[
    			77,
    			-73
    		],
    		[
    			219,
    			220
    		],
    		[
    			168,
    			66
    		],
    		[
    			42,
    			129
    		],
    		[
    			74,
    			54
    		],
    		[
    			153,
    			-14
    		],
    		[
    			292,
    			173
    		],
    		[
    			151,
    			262
    		],
    		[
    			71,
    			316
    		],
    		[
    			163,
    			300
    		],
    		[
    			13,
    			236
    		],
    		[
    			7,
    			321
    		],
    		[
    			194,
    			502
    		],
    		[
    			117,
    			-510
    		],
    		[
    			119,
    			118
    		],
    		[
    			-99,
    			279
    		],
    		[
    			87,
    			287
    		],
    		[
    			122,
    			-128
    		],
    		[
    			34,
    			449
    		],
    		[
    			152,
    			291
    		],
    		[
    			67,
    			233
    		],
    		[
    			140,
    			101
    		],
    		[
    			4,
    			165
    		],
    		[
    			122,
    			-69
    		],
    		[
    			5,
    			148
    		],
    		[
    			122,
    			85
    		],
    		[
    			134,
    			80
    		],
    		[
    			205,
    			-271
    		],
    		[
    			155,
    			-350
    		],
    		[
    			173,
    			-4
    		],
    		[
    			177,
    			-56
    		],
    		[
    			-59,
    			325
    		],
    		[
    			133,
    			473
    		],
    		[
    			126,
    			155
    		],
    		[
    			-44,
    			147
    		],
    		[
    			121,
    			338
    		],
    		[
    			168,
    			208
    		],
    		[
    			142,
    			-70
    		],
    		[
    			234,
    			111
    		],
    		[
    			-5,
    			302
    		],
    		[
    			-204,
    			195
    		],
    		[
    			148,
    			86
    		],
    		[
    			184,
    			-147
    		],
    		[
    			148,
    			-242
    		],
    		[
    			234,
    			-151
    		],
    		[
    			79,
    			60
    		],
    		[
    			172,
    			-182
    		],
    		[
    			162,
    			169
    		],
    		[
    			105,
    			-51
    		],
    		[
    			65,
    			113
    		],
    		[
    			127,
    			-292
    		],
    		[
    			-74,
    			-316
    		],
    		[
    			-105,
    			-239
    		],
    		[
    			-96,
    			-20
    		],
    		[
    			32,
    			-236
    		],
    		[
    			-81,
    			-295
    		],
    		[
    			-99,
    			-291
    		],
    		[
    			20,
    			-166
    		],
    		[
    			221,
    			-327
    		],
    		[
    			214,
    			-189
    		],
    		[
    			143,
    			-204
    		],
    		[
    			201,
    			-350
    		],
    		[
    			78,
    			1
    		],
    		[
    			145,
    			-151
    		],
    		[
    			43,
    			-183
    		],
    		[
    			265,
    			-200
    		],
    		[
    			183,
    			202
    		],
    		[
    			55,
    			317
    		],
    		[
    			56,
    			262
    		],
    		[
    			34,
    			324
    		],
    		[
    			85,
    			470
    		],
    		[
    			-39,
    			286
    		],
    		[
    			20,
    			171
    		],
    		[
    			-32,
    			339
    		],
    		[
    			37,
    			445
    		],
    		[
    			53,
    			120
    		],
    		[
    			-43,
    			197
    		],
    		[
    			67,
    			313
    		],
    		[
    			52,
    			325
    		],
    		[
    			7,
    			168
    		],
    		[
    			104,
    			222
    		],
    		[
    			78,
    			-289
    		],
    		[
    			19,
    			-371
    		],
    		[
    			70,
    			-71
    		],
    		[
    			11,
    			-249
    		],
    		[
    			101,
    			-300
    		],
    		[
    			21,
    			-335
    		],
    		[
    			-10,
    			-214
    		]
    	],
    	[
    		[
    			54716,
    			79012
    		],
    		[
    			-21,
    			-241
    		],
    		[
    			-156,
    			-2
    		],
    		[
    			53,
    			-128
    		],
    		[
    			-92,
    			-380
    		]
    	],
    	[
    		[
    			54500,
    			78261
    		],
    		[
    			-53,
    			-100
    		],
    		[
    			-243,
    			-14
    		],
    		[
    			-140,
    			-134
    		],
    		[
    			-229,
    			45
    		]
    	],
    	[
    		[
    			53835,
    			78058
    		],
    		[
    			-398,
    			153
    		],
    		[
    			-62,
    			205
    		],
    		[
    			-274,
    			-102
    		],
    		[
    			-32,
    			-113
    		],
    		[
    			-169,
    			84
    		]
    	],
    	[
    		[
    			52900,
    			78285
    		],
    		[
    			-142,
    			16
    		],
    		[
    			-125,
    			108
    		],
    		[
    			42,
    			145
    		],
    		[
    			-10,
    			104
    		]
    	],
    	[
    		[
    			52665,
    			78658
    		],
    		[
    			83,
    			33
    		],
    		[
    			141,
    			-164
    		],
    		[
    			39,
    			156
    		],
    		[
    			245,
    			-25
    		],
    		[
    			199,
    			106
    		],
    		[
    			133,
    			-18
    		],
    		[
    			87,
    			-121
    		],
    		[
    			26,
    			100
    		],
    		[
    			-40,
    			385
    		],
    		[
    			100,
    			75
    		],
    		[
    			98,
    			272
    		]
    	],
    	[
    		[
    			53776,
    			79457
    		],
    		[
    			206,
    			-190
    		],
    		[
    			157,
    			242
    		],
    		[
    			98,
    			44
    		],
    		[
    			215,
    			-180
    		],
    		[
    			131,
    			30
    		],
    		[
    			128,
    			-111
    		]
    	],
    	[
    		[
    			54711,
    			79292
    		],
    		[
    			-23,
    			-75
    		],
    		[
    			28,
    			-205
    		]
    	],
    	[
    		[
    			62817,
    			73469
    		],
    		[
    			-190,
    			78
    		],
    		[
    			-141,
    			273
    		],
    		[
    			-44,
    			223
    		]
    	],
    	[
    		[
    			63495,
    			75281
    		],
    		[
    			146,
    			-311
    		],
    		[
    			141,
    			-419
    		],
    		[
    			130,
    			-28
    		],
    		[
    			85,
    			-159
    		],
    		[
    			-228,
    			-47
    		],
    		[
    			-49,
    			-459
    		],
    		[
    			-48,
    			-207
    		],
    		[
    			-101,
    			-138
    		],
    		[
    			7,
    			-293
    		]
    	],
    	[
    		[
    			63578,
    			73220
    		],
    		[
    			-69,
    			-29
    		],
    		[
    			-173,
    			309
    		],
    		[
    			95,
    			292
    		],
    		[
    			-82,
    			174
    		],
    		[
    			-104,
    			-44
    		],
    		[
    			-327,
    			-436
    		]
    	],
    	[
    		[
    			62492,
    			74950
    		],
    		[
    			68,
    			96
    		],
    		[
    			207,
    			-169
    		],
    		[
    			149,
    			-36
    		],
    		[
    			38,
    			70
    		],
    		[
    			-136,
    			319
    		],
    		[
    			72,
    			82
    		]
    	],
    	[
    		[
    			62890,
    			75312
    		],
    		[
    			78,
    			-20
    		],
    		[
    			191,
    			-359
    		],
    		[
    			122,
    			-40
    		],
    		[
    			48,
    			150
    		],
    		[
    			166,
    			238
    		]
    	],
    	[
    		[
    			58149,
    			47921
    		],
    		[
    			-17,
    			713
    		],
    		[
    			-70,
    			268
    		]
    	],
    	[
    		[
    			58062,
    			48902
    		],
    		[
    			169,
    			-46
    		],
    		[
    			85,
    			336
    		],
    		[
    			147,
    			-38
    		]
    	],
    	[
    		[
    			58463,
    			49154
    		],
    		[
    			16,
    			-233
    		],
    		[
    			60,
    			-134
    		],
    		[
    			3,
    			-192
    		],
    		[
    			-69,
    			-124
    		],
    		[
    			-108,
    			-308
    		],
    		[
    			-101,
    			-214
    		],
    		[
    			-115,
    			-28
    		]
    	],
    	[
    		[
    			50920,
    			80916
    		],
    		[
    			204,
    			-47
    		],
    		[
    			257,
    			123
    		],
    		[
    			176,
    			-258
    		],
    		[
    			153,
    			-138
    		]
    	],
    	[
    		[
    			51710,
    			80596
    		],
    		[
    			-32,
    			-400
    		]
    	],
    	[
    		[
    			51678,
    			80196
    		],
    		[
    			-72,
    			-22
    		],
    		[
    			-30,
    			-331
    		]
    	],
    	[
    		[
    			51576,
    			79843
    		],
    		[
    			-243,
    			269
    		],
    		[
    			-143,
    			-46
    		],
    		[
    			-194,
    			279
    		],
    		[
    			-129,
    			237
    		],
    		[
    			-129,
    			10
    		],
    		[
    			-40,
    			207
    		]
    	],
    	[
    		[
    			50698,
    			80799
    		],
    		[
    			222,
    			117
    		]
    	],
    	[
    		[
    			50747,
    			54278
    		],
    		[
    			-229,
    			-69
    		]
    	],
    	[
    		[
    			50518,
    			54209
    		],
    		[
    			-69,
    			407
    		],
    		[
    			13,
    			1357
    		],
    		[
    			-56,
    			122
    		],
    		[
    			-11,
    			290
    		],
    		[
    			-96,
    			207
    		],
    		[
    			-85,
    			174
    		],
    		[
    			35,
    			311
    		]
    	],
    	[
    		[
    			50249,
    			57077
    		],
    		[
    			96,
    			67
    		],
    		[
    			56,
    			258
    		],
    		[
    			136,
    			56
    		],
    		[
    			61,
    			176
    		]
    	],
    	[
    		[
    			50598,
    			57634
    		],
    		[
    			93,
    			173
    		],
    		[
    			100,
    			2
    		],
    		[
    			212,
    			-340
    		]
    	],
    	[
    		[
    			51003,
    			57469
    		],
    		[
    			-11,
    			-197
    		],
    		[
    			62,
    			-350
    		],
    		[
    			-54,
    			-238
    		],
    		[
    			29,
    			-159
    		],
    		[
    			-135,
    			-366
    		],
    		[
    			-86,
    			-181
    		],
    		[
    			-52,
    			-372
    		],
    		[
    			7,
    			-376
    		],
    		[
    			-16,
    			-952
    		]
    	],
    	[
    		[
    			49214,
    			56277
    		],
    		[
    			-190,
    			152
    		],
    		[
    			-130,
    			-22
    		],
    		[
    			-97,
    			-149
    		],
    		[
    			-125,
    			125
    		],
    		[
    			-49,
    			195
    		],
    		[
    			-125,
    			129
    		]
    	],
    	[
    		[
    			48498,
    			56707
    		],
    		[
    			-18,
    			343
    		],
    		[
    			76,
    			250
    		],
    		[
    			-7,
    			200
    		],
    		[
    			221,
    			490
    		],
    		[
    			41,
    			405
    		],
    		[
    			76,
    			144
    		],
    		[
    			134,
    			-79
    		],
    		[
    			116,
    			120
    		],
    		[
    			38,
    			152
    		],
    		[
    			216,
    			265
    		],
    		[
    			53,
    			184
    		],
    		[
    			259,
    			246
    		],
    		[
    			153,
    			84
    		],
    		[
    			70,
    			-114
    		],
    		[
    			178,
    			3
    		]
    	],
    	[
    		[
    			50104,
    			59400
    		],
    		[
    			-22,
    			-286
    		],
    		[
    			37,
    			-269
    		],
    		[
    			156,
    			-386
    		],
    		[
    			9,
    			-286
    		],
    		[
    			320,
    			-134
    		],
    		[
    			-6,
    			-405
    		]
    	],
    	[
    		[
    			50249,
    			57077
    		],
    		[
    			-243,
    			13
    		]
    	],
    	[
    		[
    			50006,
    			57090
    		],
    		[
    			-128,
    			47
    		],
    		[
    			-90,
    			-96
    		],
    		[
    			-123,
    			43
    		],
    		[
    			-482,
    			-27
    		],
    		[
    			-7,
    			-336
    		],
    		[
    			38,
    			-444
    		]
    	],
    	[
    		[
    			75742,
    			63602
    		],
    		[
    			-6,
    			-424
    		],
    		[
    			-97,
    			90
    		],
    		[
    			18,
    			-476
    		]
    	],
    	[
    		[
    			75657,
    			62792
    		],
    		[
    			-79,
    			308
    		],
    		[
    			-16,
    			301
    		],
    		[
    			-53,
    			285
    		],
    		[
    			-116,
    			344
    		],
    		[
    			-256,
    			23
    		],
    		[
    			25,
    			-243
    		],
    		[
    			-87,
    			-329
    		],
    		[
    			-118,
    			120
    		],
    		[
    			-41,
    			-108
    		],
    		[
    			-78,
    			65
    		],
    		[
    			-108,
    			53
    		]
    	],
    	[
    		[
    			74730,
    			63611
    		],
    		[
    			-43,
    			486
    		],
    		[
    			-96,
    			444
    		],
    		[
    			47,
    			356
    		],
    		[
    			-171,
    			159
    		],
    		[
    			62,
    			215
    		],
    		[
    			173,
    			220
    		],
    		[
    			-200,
    			313
    		],
    		[
    			98,
    			401
    		],
    		[
    			220,
    			-255
    		],
    		[
    			133,
    			-30
    		],
    		[
    			24,
    			-410
    		],
    		[
    			265,
    			-81
    		],
    		[
    			257,
    			8
    		],
    		[
    			160,
    			-101
    		],
    		[
    			-128,
    			-500
    		],
    		[
    			-124,
    			-34
    		],
    		[
    			-86,
    			-336
    		],
    		[
    			152,
    			-306
    		],
    		[
    			46,
    			377
    		],
    		[
    			76,
    			2
    		],
    		[
    			147,
    			-937
    		]
    	],
    	[
    		[
    			56293,
    			76715
    		],
    		[
    			80,
    			-243
    		],
    		[
    			108,
    			43
    		],
    		[
    			213,
    			-92
    		],
    		[
    			408,
    			-31
    		],
    		[
    			138,
    			150
    		],
    		[
    			327,
    			138
    		],
    		[
    			202,
    			-215
    		],
    		[
    			163,
    			-62
    		]
    	],
    	[
    		[
    			57932,
    			76403
    		],
    		[
    			-144,
    			-245
    		],
    		[
    			-101,
    			-422
    		],
    		[
    			89,
    			-337
    		]
    	],
    	[
    		[
    			57776,
    			75399
    		],
    		[
    			-239,
    			79
    		],
    		[
    			-283,
    			-186
    		]
    	],
    	[
    		[
    			57254,
    			75292
    		],
    		[
    			-3,
    			-294
    		],
    		[
    			-252,
    			-56
    		],
    		[
    			-196,
    			206
    		],
    		[
    			-222,
    			-162
    		],
    		[
    			-206,
    			17
    		]
    	],
    	[
    		[
    			56375,
    			75003
    		],
    		[
    			-20,
    			391
    		],
    		[
    			-139,
    			189
    		]
    	],
    	[
    		[
    			56216,
    			75583
    		],
    		[
    			46,
    			84
    		],
    		[
    			-30,
    			70
    		],
    		[
    			47,
    			188
    		],
    		[
    			105,
    			185
    		],
    		[
    			-135,
    			255
    		],
    		[
    			-24,
    			216
    		],
    		[
    			68,
    			134
    		]
    	],
    	[
    		[
    			28462,
    			64617
    		],
    		[
    			-68,
    			-29
    		],
    		[
    			-70,
    			340
    		],
    		[
    			-104,
    			171
    		],
    		[
    			60,
    			375
    		],
    		[
    			84,
    			-23
    		],
    		[
    			97,
    			-491
    		],
    		[
    			1,
    			-343
    		]
    	],
    	[
    		[
    			28383,
    			66284
    		],
    		[
    			-303,
    			-95
    		],
    		[
    			-19,
    			219
    		],
    		[
    			130,
    			47
    		],
    		[
    			184,
    			-18
    		],
    		[
    			8,
    			-153
    		]
    	],
    	[
    		[
    			28611,
    			66290
    		],
    		[
    			-48,
    			-420
    		],
    		[
    			-51,
    			75
    		],
    		[
    			4,
    			309
    		],
    		[
    			-124,
    			234
    		],
    		[
    			-1,
    			67
    		],
    		[
    			220,
    			-265
    		]
    	],
    	[
    		[
    			55279,
    			77084
    		],
    		[
    			100,
    			2
    		],
    		[
    			-69,
    			-260
    		],
    		[
    			134,
    			-227
    		],
    		[
    			-41,
    			-278
    		],
    		[
    			-65,
    			-27
    		]
    	],
    	[
    		[
    			55338,
    			76294
    		],
    		[
    			-52,
    			-53
    		],
    		[
    			-90,
    			-138
    		],
    		[
    			-41,
    			-325
    		]
    	],
    	[
    		[
    			55155,
    			75778
    		],
    		[
    			-246,
    			224
    		],
    		[
    			-105,
    			247
    		],
    		[
    			-106,
    			130
    		],
    		[
    			-127,
    			221
    		],
    		[
    			-61,
    			183
    		],
    		[
    			-136,
    			277
    		],
    		[
    			59,
    			245
    		],
    		[
    			99,
    			-136
    		],
    		[
    			60,
    			123
    		],
    		[
    			130,
    			13
    		],
    		[
    			239,
    			-98
    		],
    		[
    			192,
    			8
    		],
    		[
    			126,
    			-131
    		]
    	],
    	[
    		[
    			56523,
    			82432
    		],
    		[
    			268,
    			-4
    		],
    		[
    			302,
    			223
    		],
    		[
    			64,
    			333
    		],
    		[
    			228,
    			190
    		],
    		[
    			-26,
    			264
    		]
    	],
    	[
    		[
    			57359,
    			83438
    		],
    		[
    			169,
    			100
    		],
    		[
    			298,
    			228
    		]
    	],
    	[
    		[
    			57826,
    			83766
    		],
    		[
    			293,
    			-149
    		],
    		[
    			39,
    			-146
    		],
    		[
    			146,
    			70
    		],
    		[
    			272,
    			-141
    		],
    		[
    			27,
    			-277
    		],
    		[
    			-60,
    			-159
    		],
    		[
    			174,
    			-387
    		],
    		[
    			113,
    			-108
    		],
    		[
    			-16,
    			-107
    		],
    		[
    			187,
    			-104
    		],
    		[
    			80,
    			-157
    		],
    		[
    			-108,
    			-129
    		],
    		[
    			-224,
    			20
    		],
    		[
    			-54,
    			-55
    		],
    		[
    			66,
    			-196
    		],
    		[
    			68,
    			-379
    		]
    	],
    	[
    		[
    			58829,
    			81362
    		],
    		[
    			-239,
    			-35
    		],
    		[
    			-85,
    			-129
    		],
    		[
    			-18,
    			-298
    		],
    		[
    			-111,
    			57
    		],
    		[
    			-250,
    			-28
    		],
    		[
    			-73,
    			138
    		],
    		[
    			-104,
    			-103
    		],
    		[
    			-105,
    			86
    		],
    		[
    			-218,
    			12
    		],
    		[
    			-310,
    			141
    		],
    		[
    			-281,
    			47
    		],
    		[
    			-215,
    			-14
    		],
    		[
    			-152,
    			-160
    		],
    		[
    			-133,
    			-23
    		]
    	],
    	[
    		[
    			56535,
    			81053
    		],
    		[
    			-6,
    			263
    		],
    		[
    			-85,
    			274
    		],
    		[
    			166,
    			121
    		],
    		[
    			2,
    			235
    		],
    		[
    			-77,
    			225
    		],
    		[
    			-12,
    			261
    		]
    	],
    	[
    		[
    			25238,
    			61101
    		],
    		[
    			-2,
    			87
    		],
    		[
    			33,
    			27
    		],
    		[
    			51,
    			-70
    		],
    		[
    			99,
    			357
    		],
    		[
    			53,
    			8
    		]
    	],
    	[
    		[
    			25472,
    			61510
    		],
    		[
    			1,
    			-87
    		],
    		[
    			53,
    			-3
    		],
    		[
    			-5,
    			-160
    		],
    		[
    			-45,
    			-256
    		],
    		[
    			24,
    			-91
    		],
    		[
    			-29,
    			-212
    		],
    		[
    			18,
    			-56
    		],
    		[
    			-32,
    			-299
    		],
    		[
    			-55,
    			-156
    		],
    		[
    			-50,
    			-19
    		],
    		[
    			-55,
    			-205
    		]
    	],
    	[
    		[
    			25297,
    			59966
    		],
    		[
    			-83,
    			0
    		],
    		[
    			22,
    			667
    		],
    		[
    			2,
    			468
    		]
    	],
    	[
    		[
    			31359,
    			37147
    		],
    		[
    			-200,
    			-81
    		],
    		[
    			-109,
    			814
    		],
    		[
    			-150,
    			663
    		],
    		[
    			88,
    			572
    		],
    		[
    			-146,
    			250
    		],
    		[
    			-37,
    			426
    		],
    		[
    			-136,
    			402
    		]
    	],
    	[
    		[
    			30669,
    			40193
    		],
    		[
    			175,
    			638
    		],
    		[
    			-119,
    			496
    		],
    		[
    			63,
    			199
    		],
    		[
    			-49,
    			219
    		],
    		[
    			108,
    			295
    		],
    		[
    			6,
    			503
    		],
    		[
    			13,
    			415
    		],
    		[
    			60,
    			200
    		],
    		[
    			-240,
    			951
    		]
    	],
    	[
    		[
    			30686,
    			44109
    		],
    		[
    			206,
    			-50
    		],
    		[
    			143,
    			13
    		],
    		[
    			62,
    			179
    		],
    		[
    			243,
    			239
    		],
    		[
    			147,
    			222
    		],
    		[
    			363,
    			100
    		],
    		[
    			-29,
    			-443
    		],
    		[
    			34,
    			-227
    		],
    		[
    			-23,
    			-396
    		],
    		[
    			302,
    			-529
    		],
    		[
    			311,
    			-98
    		],
    		[
    			109,
    			-220
    		],
    		[
    			188,
    			-117
    		],
    		[
    			115,
    			-172
    		],
    		[
    			175,
    			6
    		],
    		[
    			161,
    			-175
    		],
    		[
    			12,
    			-342
    		],
    		[
    			55,
    			-172
    		],
    		[
    			3,
    			-255
    		],
    		[
    			-81,
    			-10
    		],
    		[
    			107,
    			-688
    		],
    		[
    			533,
    			-24
    		],
    		[
    			-41,
    			-342
    		],
    		[
    			30,
    			-233
    		],
    		[
    			151,
    			-166
    		],
    		[
    			66,
    			-367
    		],
    		[
    			-49,
    			-465
    		],
    		[
    			-77,
    			-259
    		],
    		[
    			27,
    			-337
    		],
    		[
    			-87,
    			-122
    		]
    	],
    	[
    		[
    			33842,
    			38659
    		],
    		[
    			-4,
    			182
    		],
    		[
    			-259,
    			302
    		],
    		[
    			-258,
    			9
    		],
    		[
    			-484,
    			-172
    		],
    		[
    			-133,
    			-520
    		],
    		[
    			-7,
    			-318
    		],
    		[
    			-110,
    			-708
    		]
    	],
    	[
    		[
    			34826,
    			35372
    		],
    		[
    			54,
    			341
    		],
    		[
    			38,
    			350
    		],
    		[
    			0,
    			325
    		],
    		[
    			-100,
    			107
    		],
    		[
    			-104,
    			-96
    		],
    		[
    			-103,
    			26
    		],
    		[
    			-33,
    			228
    		],
    		[
    			-26,
    			541
    		],
    		[
    			-52,
    			177
    		],
    		[
    			-187,
    			160
    		],
    		[
    			-114,
    			-116
    		],
    		[
    			-293,
    			113
    		],
    		[
    			18,
    			802
    		],
    		[
    			-82,
    			329
    		]
    	],
    	[
    		[
    			30686,
    			44109
    		],
    		[
    			-157,
    			-102
    		],
    		[
    			-126,
    			68
    		],
    		[
    			18,
    			898
    		],
    		[
    			-228,
    			-348
    		],
    		[
    			-245,
    			15
    		],
    		[
    			-105,
    			315
    		],
    		[
    			-184,
    			34
    		],
    		[
    			59,
    			254
    		],
    		[
    			-155,
    			359
    		],
    		[
    			-115,
    			532
    		],
    		[
    			73,
    			108
    		],
    		[
    			0,
    			250
    		],
    		[
    			168,
    			171
    		],
    		[
    			-28,
    			319
    		],
    		[
    			71,
    			206
    		],
    		[
    			20,
    			275
    		],
    		[
    			318,
    			402
    		],
    		[
    			227,
    			114
    		],
    		[
    			37,
    			89
    		],
    		[
    			251,
    			-28
    		]
    	],
    	[
    		[
    			30585,
    			48040
    		],
    		[
    			125,
    			1620
    		],
    		[
    			6,
    			256
    		],
    		[
    			-43,
    			339
    		],
    		[
    			-123,
    			215
    		],
    		[
    			1,
    			430
    		],
    		[
    			156,
    			97
    		],
    		[
    			56,
    			-61
    		],
    		[
    			9,
    			226
    		],
    		[
    			-162,
    			61
    		],
    		[
    			-4,
    			370
    		],
    		[
    			541,
    			-13
    		],
    		[
    			92,
    			203
    		],
    		[
    			77,
    			-187
    		],
    		[
    			55,
    			-349
    		],
    		[
    			52,
    			73
    		]
    	],
    	[
    		[
    			31423,
    			51320
    		],
    		[
    			153,
    			-312
    		],
    		[
    			216,
    			38
    		],
    		[
    			54,
    			181
    		],
    		[
    			206,
    			138
    		],
    		[
    			115,
    			97
    		],
    		[
    			32,
    			250
    		],
    		[
    			198,
    			168
    		],
    		[
    			-15,
    			124
    		],
    		[
    			-235,
    			51
    		],
    		[
    			-39,
    			372
    		],
    		[
    			12,
    			396
    		],
    		[
    			-125,
    			153
    		],
    		[
    			52,
    			55
    		],
    		[
    			206,
    			-76
    		],
    		[
    			221,
    			-148
    		],
    		[
    			80,
    			140
    		],
    		[
    			200,
    			92
    		],
    		[
    			310,
    			221
    		],
    		[
    			102,
    			225
    		],
    		[
    			-37,
    			167
    		]
    	],
    	[
    		[
    			33129,
    			53652
    		],
    		[
    			145,
    			26
    		],
    		[
    			64,
    			-136
    		],
    		[
    			-36,
    			-259
    		],
    		[
    			96,
    			-90
    		],
    		[
    			63,
    			-274
    		],
    		[
    			-77,
    			-209
    		],
    		[
    			-44,
    			-502
    		],
    		[
    			71,
    			-299
    		],
    		[
    			20,
    			-274
    		],
    		[
    			171,
    			-277
    		],
    		[
    			137,
    			-29
    		],
    		[
    			30,
    			116
    		],
    		[
    			88,
    			25
    		],
    		[
    			126,
    			104
    		],
    		[
    			90,
    			157
    		],
    		[
    			154,
    			-50
    		],
    		[
    			67,
    			21
    		]
    	],
    	[
    		[
    			34294,
    			51702
    		],
    		[
    			151,
    			-48
    		],
    		[
    			25,
    			120
    		],
    		[
    			-46,
    			118
    		],
    		[
    			28,
    			171
    		],
    		[
    			112,
    			-53
    		],
    		[
    			131,
    			61
    		],
    		[
    			159,
    			-125
    		]
    	],
    	[
    		[
    			34854,
    			51946
    		],
    		[
    			121,
    			-122
    		],
    		[
    			86,
    			160
    		],
    		[
    			62,
    			-25
    		],
    		[
    			38,
    			-166
    		],
    		[
    			133,
    			42
    		],
    		[
    			107,
    			224
    		],
    		[
    			85,
    			436
    		],
    		[
    			164,
    			540
    		]
    	],
    	[
    		[
    			35650,
    			53035
    		],
    		[
    			95,
    			28
    		],
    		[
    			69,
    			-327
    		],
    		[
    			155,
    			-1033
    		],
    		[
    			149,
    			-97
    		],
    		[
    			7,
    			-408
    		],
    		[
    			-208,
    			-487
    		],
    		[
    			86,
    			-178
    		],
    		[
    			491,
    			-92
    		],
    		[
    			10,
    			-593
    		],
    		[
    			211,
    			388
    		],
    		[
    			349,
    			-212
    		],
    		[
    			462,
    			-361
    		],
    		[
    			135,
    			-346
    		],
    		[
    			-45,
    			-327
    		],
    		[
    			323,
    			182
    		],
    		[
    			540,
    			-313
    		],
    		[
    			415,
    			23
    		],
    		[
    			411,
    			-489
    		],
    		[
    			355,
    			-662
    		],
    		[
    			214,
    			-170
    		],
    		[
    			237,
    			-24
    		],
    		[
    			101,
    			-186
    		],
    		[
    			94,
    			-752
    		],
    		[
    			46,
    			-358
    		],
    		[
    			-110,
    			-977
    		],
    		[
    			-142,
    			-385
    		],
    		[
    			-391,
    			-822
    		],
    		[
    			-177,
    			-668
    		],
    		[
    			-206,
    			-513
    		],
    		[
    			-69,
    			-11
    		],
    		[
    			-78,
    			-435
    		],
    		[
    			20,
    			-1107
    		],
    		[
    			-77,
    			-910
    		],
    		[
    			-30,
    			-390
    		],
    		[
    			-88,
    			-233
    		],
    		[
    			-49,
    			-790
    		],
    		[
    			-282,
    			-771
    		],
    		[
    			-47,
    			-610
    		],
    		[
    			-225,
    			-256
    		],
    		[
    			-65,
    			-355
    		],
    		[
    			-302,
    			2
    		],
    		[
    			-437,
    			-227
    		],
    		[
    			-195,
    			-263
    		],
    		[
    			-311,
    			-173
    		],
    		[
    			-327,
    			-470
    		],
    		[
    			-235,
    			-586
    		],
    		[
    			-41,
    			-441
    		],
    		[
    			46,
    			-326
    		],
    		[
    			-51,
    			-597
    		],
    		[
    			-63,
    			-289
    		],
    		[
    			-195,
    			-325
    		],
    		[
    			-308,
    			-1040
    		],
    		[
    			-244,
    			-468
    		],
    		[
    			-189,
    			-277
    		],
    		[
    			-127,
    			-562
    		],
    		[
    			-183,
    			-337
    		]
    	],
    	[
    		[
    			35174,
    			30629
    		],
    		[
    			-77,
    			334
    		],
    		[
    			122,
    			280
    		],
    		[
    			-160,
    			402
    		],
    		[
    			-218,
    			327
    		],
    		[
    			-286,
    			379
    		],
    		[
    			-103,
    			-18
    		],
    		[
    			-279,
    			457
    		],
    		[
    			-180,
    			-63
    		]
    	],
    	[
    		[
    			81723,
    			53254
    		],
    		[
    			110,
    			221
    		],
    		[
    			236,
    			323
    		]
    	],
    	[
    		[
    			82069,
    			53798
    		],
    		[
    			-13,
    			-291
    		],
    		[
    			-16,
    			-377
    		],
    		[
    			-133,
    			19
    		],
    		[
    			-58,
    			-202
    		],
    		[
    			-126,
    			307
    		]
    	],
    	[
    		[
    			75471,
    			66988
    		],
    		[
    			113,
    			-189
    		],
    		[
    			-20,
    			-363
    		],
    		[
    			-227,
    			-17
    		],
    		[
    			-234,
    			39
    		],
    		[
    			-175,
    			-92
    		],
    		[
    			-252,
    			224
    		],
    		[
    			-6,
    			119
    		]
    	],
    	[
    		[
    			74670,
    			66709
    		],
    		[
    			184,
    			439
    		],
    		[
    			150,
    			150
    		],
    		[
    			198,
    			-137
    		],
    		[
    			147,
    			-14
    		],
    		[
    			122,
    			-159
    		]
    	],
    	[
    		[
    			58175,
    			37528
    		],
    		[
    			-393,
    			-435
    		],
    		[
    			-249,
    			-442
    		],
    		[
    			-93,
    			-393
    		],
    		[
    			-83,
    			-222
    		],
    		[
    			-152,
    			-47
    		],
    		[
    			-48,
    			-283
    		],
    		[
    			-28,
    			-184
    		],
    		[
    			-178,
    			-138
    		],
    		[
    			-226,
    			29
    		],
    		[
    			-133,
    			166
    		],
    		[
    			-117,
    			71
    		],
    		[
    			-135,
    			-137
    		],
    		[
    			-68,
    			-283
    		],
    		[
    			-132,
    			-177
    		],
    		[
    			-139,
    			-264
    		],
    		[
    			-199,
    			-60
    		],
    		[
    			-62,
    			207
    		],
    		[
    			26,
    			360
    		],
    		[
    			-165,
    			562
    		],
    		[
    			-75,
    			88
    		]
    	],
    	[
    		[
    			55526,
    			35946
    		],
    		[
    			0,
    			1725
    		],
    		[
    			274,
    			20
    		],
    		[
    			8,
    			2105
    		],
    		[
    			207,
    			19
    		],
    		[
    			428,
    			207
    		],
    		[
    			106,
    			-243
    		],
    		[
    			177,
    			231
    		],
    		[
    			85,
    			2
    		],
    		[
    			156,
    			133
    		]
    	],
    	[
    		[
    			56967,
    			40145
    		],
    		[
    			50,
    			-44
    		]
    	],
    	[
    		[
    			57017,
    			40101
    		],
    		[
    			107,
    			-473
    		],
    		[
    			56,
    			-105
    		],
    		[
    			87,
    			-342
    		],
    		[
    			315,
    			-649
    		],
    		[
    			119,
    			-64
    		],
    		[
    			0,
    			-208
    		],
    		[
    			82,
    			-375
    		],
    		[
    			215,
    			-90
    		],
    		[
    			177,
    			-267
    		]
    	],
    	[
    		[
    			54244,
    			54965
    		],
    		[
    			229,
    			44
    		],
    		[
    			52,
    			152
    		],
    		[
    			46,
    			-11
    		],
    		[
    			69,
    			-134
    		],
    		[
    			350,
    			226
    		],
    		[
    			118,
    			230
    		],
    		[
    			145,
    			207
    		],
    		[
    			-28,
    			208
    		],
    		[
    			78,
    			54
    		],
    		[
    			269,
    			-36
    		],
    		[
    			261,
    			273
    		],
    		[
    			201,
    			645
    		],
    		[
    			141,
    			239
    		],
    		[
    			176,
    			101
    		]
    	],
    	[
    		[
    			56351,
    			57163
    		],
    		[
    			31,
    			-253
    		],
    		[
    			160,
    			-369
    		],
    		[
    			1,
    			-241
    		],
    		[
    			-45,
    			-246
    		],
    		[
    			18,
    			-184
    		],
    		[
    			96,
    			-170
    		]
    	],
    	[
    		[
    			56612,
    			55700
    		],
    		[
    			212,
    			-258
    		]
    	],
    	[
    		[
    			56824,
    			55442
    		],
    		[
    			152,
    			-239
    		],
    		[
    			2,
    			-192
    		],
    		[
    			187,
    			-308
    		],
    		[
    			116,
    			-255
    		],
    		[
    			70,
    			-355
    		],
    		[
    			208,
    			-234
    		],
    		[
    			44,
    			-187
    		]
    	],
    	[
    		[
    			57603,
    			53672
    		],
    		[
    			-91,
    			-63
    		],
    		[
    			-178,
    			14
    		],
    		[
    			-209,
    			62
    		],
    		[
    			-104,
    			-51
    		],
    		[
    			-41,
    			-143
    		],
    		[
    			-90,
    			-18
    		],
    		[
    			-110,
    			125
    		],
    		[
    			-309,
    			-295
    		],
    		[
    			-127,
    			60
    		],
    		[
    			-38,
    			-46
    		],
    		[
    			-83,
    			-357
    		],
    		[
    			-207,
    			115
    		],
    		[
    			-203,
    			59
    		],
    		[
    			-177,
    			218
    		],
    		[
    			-229,
    			200
    		],
    		[
    			-149,
    			-190
    		],
    		[
    			-108,
    			-300
    		],
    		[
    			-25,
    			-412
    		]
    	],
    	[
    		[
    			55125,
    			52650
    		],
    		[
    			-178,
    			33
    		],
    		[
    			-188,
    			99
    		],
    		[
    			-166,
    			-313
    		],
    		[
    			-146,
    			-550
    		]
    	],
    	[
    		[
    			54447,
    			51919
    		],
    		[
    			-29,
    			172
    		],
    		[
    			-12,
    			269
    		],
    		[
    			-127,
    			190
    		],
    		[
    			-103,
    			305
    		],
    		[
    			-23,
    			212
    		],
    		[
    			-132,
    			309
    		],
    		[
    			23,
    			176
    		],
    		[
    			-28,
    			249
    		],
    		[
    			21,
    			458
    		],
    		[
    			67,
    			107
    		],
    		[
    			140,
    			599
    		]
    	],
    	[
    		[
    			32315,
    			78082
    		],
    		[
    			202,
    			-79
    		],
    		[
    			257,
    			16
    		],
    		[
    			-137,
    			-242
    		],
    		[
    			-102,
    			-38
    		],
    		[
    			-353,
    			250
    		],
    		[
    			-69,
    			198
    		],
    		[
    			105,
    			183
    		],
    		[
    			97,
    			-288
    		]
    	],
    	[
    		[
    			32831,
    			79592
    		],
    		[
    			-135,
    			-11
    		],
    		[
    			-360,
    			186
    		],
    		[
    			-258,
    			279
    		],
    		[
    			96,
    			49
    		],
    		[
    			365,
    			-148
    		],
    		[
    			284,
    			-247
    		],
    		[
    			8,
    			-108
    		]
    	],
    	[
    		[
    			15692,
    			79240
    		],
    		[
    			-140,
    			-82
    		],
    		[
    			-456,
    			269
    		],
    		[
    			-84,
    			209
    		],
    		[
    			-248,
    			207
    		],
    		[
    			-50,
    			168
    		],
    		[
    			-286,
    			107
    		],
    		[
    			-107,
    			321
    		],
    		[
    			24,
    			137
    		],
    		[
    			291,
    			-129
    		],
    		[
    			171,
    			-89
    		],
    		[
    			261,
    			-63
    		],
    		[
    			94,
    			-204
    		],
    		[
    			138,
    			-280
    		],
    		[
    			277,
    			-244
    		],
    		[
    			115,
    			-327
    		]
    	],
    	[
    		[
    			34407,
    			80527
    		],
    		[
    			-184,
    			-517
    		],
    		[
    			181,
    			199
    		],
    		[
    			187,
    			-126
    		],
    		[
    			-98,
    			-206
    		],
    		[
    			247,
    			-162
    		],
    		[
    			128,
    			144
    		],
    		[
    			277,
    			-182
    		],
    		[
    			-86,
    			-433
    		],
    		[
    			194,
    			101
    		],
    		[
    			36,
    			-313
    		],
    		[
    			86,
    			-367
    		],
    		[
    			-117,
    			-520
    		],
    		[
    			-125,
    			-22
    		],
    		[
    			-183,
    			111
    		],
    		[
    			60,
    			484
    		],
    		[
    			-77,
    			75
    		],
    		[
    			-322,
    			-513
    		],
    		[
    			-166,
    			21
    		],
    		[
    			196,
    			277
    		],
    		[
    			-267,
    			144
    		],
    		[
    			-298,
    			-35
    		],
    		[
    			-539,
    			18
    		],
    		[
    			-43,
    			175
    		],
    		[
    			173,
    			208
    		],
    		[
    			-121,
    			160
    		],
    		[
    			234,
    			356
    		],
    		[
    			287,
    			941
    		],
    		[
    			172,
    			336
    		],
    		[
    			241,
    			204
    		],
    		[
    			129,
    			-26
    		],
    		[
    			-54,
    			-160
    		],
    		[
    			-148,
    			-372
    		]
    	],
    	[
    		[
    			13005,
    			82584
    		],
    		[
    			131,
    			-76
    		],
    		[
    			267,
    			47
    		],
    		[
    			-84,
    			-671
    		],
    		[
    			242,
    			-475
    		],
    		[
    			-111,
    			1
    		],
    		[
    			-167,
    			270
    		],
    		[
    			-103,
    			272
    		],
    		[
    			-140,
    			184
    		],
    		[
    			-51,
    			260
    		],
    		[
    			16,
    			188
    		]
    	],
    	[
    		[
    			27981,
    			87304
    		],
    		[
    			-108,
    			-310
    		],
    		[
    			-123,
    			50
    		],
    		[
    			-73,
    			176
    		],
    		[
    			13,
    			41
    		],
    		[
    			107,
    			177
    		],
    		[
    			114,
    			-13
    		],
    		[
    			70,
    			-121
    		]
    	],
    	[
    		[
    			27250,
    			87631
    		],
    		[
    			-325,
    			-326
    		],
    		[
    			-196,
    			13
    		],
    		[
    			-61,
    			160
    		],
    		[
    			207,
    			273
    		],
    		[
    			381,
    			-6
    		],
    		[
    			-6,
    			-114
    		]
    	],
    	[
    		[
    			26344,
    			89371
    		],
    		[
    			51,
    			-259
    		],
    		[
    			143,
    			91
    		],
    		[
    			161,
    			-155
    		],
    		[
    			304,
    			-203
    		],
    		[
    			318,
    			-184
    		],
    		[
    			25,
    			-281
    		],
    		[
    			204,
    			46
    		],
    		[
    			199,
    			-196
    		],
    		[
    			-247,
    			-186
    		],
    		[
    			-432,
    			142
    		],
    		[
    			-156,
    			266
    		],
    		[
    			-275,
    			-314
    		],
    		[
    			-396,
    			-306
    		],
    		[
    			-95,
    			346
    		],
    		[
    			-377,
    			-57
    		],
    		[
    			242,
    			292
    		],
    		[
    			35,
    			465
    		],
    		[
    			95,
    			542
    		],
    		[
    			201,
    			-49
    		]
    	],
    	[
    		[
    			28926,
    			90253
    		],
    		[
    			-312,
    			-30
    		],
    		[
    			-69,
    			289
    		],
    		[
    			118,
    			331
    		],
    		[
    			255,
    			82
    		],
    		[
    			217,
    			-163
    		],
    		[
    			3,
    			-253
    		],
    		[
    			-32,
    			-82
    		],
    		[
    			-180,
    			-174
    		]
    	],
    	[
    		[
    			23431,
    			91410
    		],
    		[
    			-173,
    			-207
    		],
    		[
    			-374,
    			179
    		],
    		[
    			-226,
    			-65
    		],
    		[
    			-380,
    			266
    		],
    		[
    			245,
    			183
    		],
    		[
    			194,
    			256
    		],
    		[
    			295,
    			-168
    		],
    		[
    			166,
    			-106
    		],
    		[
    			84,
    			-112
    		],
    		[
    			169,
    			-226
    		]
    	],
    	[
    		[
    			31350,
    			77248
    		],
    		[
    			-181,
    			334
    		],
    		[
    			0,
    			805
    		],
    		[
    			-123,
    			171
    		],
    		[
    			-187,
    			-100
    		],
    		[
    			-92,
    			155
    		],
    		[
    			-212,
    			-446
    		],
    		[
    			-84,
    			-460
    		],
    		[
    			-99,
    			-269
    		],
    		[
    			-118,
    			-91
    		],
    		[
    			-89,
    			-30
    		],
    		[
    			-28,
    			-146
    		],
    		[
    			-512,
    			0
    		],
    		[
    			-422,
    			-4
    		],
    		[
    			-125,
    			-109
    		],
    		[
    			-294,
    			-425
    		],
    		[
    			-34,
    			-46
    		],
    		[
    			-89,
    			-231
    		],
    		[
    			-255,
    			1
    		],
    		[
    			-273,
    			-3
    		],
    		[
    			-125,
    			-93
    		],
    		[
    			44,
    			-116
    		],
    		[
    			25,
    			-181
    		],
    		[
    			-5,
    			-60
    		],
    		[
    			-363,
    			-293
    		],
    		[
    			-286,
    			-93
    		],
    		[
    			-323,
    			-316
    		],
    		[
    			-70,
    			0
    		],
    		[
    			-94,
    			93
    		],
    		[
    			-31,
    			85
    		],
    		[
    			6,
    			61
    		],
    		[
    			61,
    			207
    		],
    		[
    			131,
    			325
    		],
    		[
    			81,
    			349
    		],
    		[
    			-56,
    			514
    		],
    		[
    			-59,
    			536
    		],
    		[
    			-290,
    			277
    		],
    		[
    			35,
    			105
    		],
    		[
    			-41,
    			73
    		],
    		[
    			-76,
    			0
    		],
    		[
    			-56,
    			93
    		],
    		[
    			-14,
    			140
    		],
    		[
    			-54,
    			-61
    		],
    		[
    			-75,
    			18
    		],
    		[
    			17,
    			59
    		],
    		[
    			-65,
    			58
    		],
    		[
    			-27,
    			155
    		],
    		[
    			-216,
    			189
    		],
    		[
    			-224,
    			197
    		],
    		[
    			-272,
    			229
    		],
    		[
    			-261,
    			214
    		],
    		[
    			-248,
    			-167
    		],
    		[
    			-91,
    			-6
    		],
    		[
    			-342,
    			154
    		],
    		[
    			-225,
    			-77
    		],
    		[
    			-269,
    			183
    		],
    		[
    			-284,
    			94
    		],
    		[
    			-194,
    			36
    		],
    		[
    			-86,
    			100
    		],
    		[
    			-49,
    			325
    		],
    		[
    			-94,
    			-3
    		],
    		[
    			-1,
    			-227
    		],
    		[
    			-575,
    			0
    		],
    		[
    			-951,
    			0
    		],
    		[
    			-944,
    			0
    		],
    		[
    			-833,
    			0
    		],
    		[
    			-834,
    			0
    		],
    		[
    			-819,
    			0
    		],
    		[
    			-847,
    			0
    		],
    		[
    			-273,
    			0
    		],
    		[
    			-825,
    			0
    		],
    		[
    			-788,
    			0
    		]
    	],
    	[
    		[
    			15878,
    			79530
    		],
    		[
    			-38,
    			1
    		],
    		[
    			-537,
    			581
    		],
    		[
    			-199,
    			255
    		],
    		[
    			-503,
    			244
    		],
    		[
    			-155,
    			523
    		],
    		[
    			40,
    			363
    		],
    		[
    			-356,
    			252
    		],
    		[
    			-48,
    			476
    		],
    		[
    			-336,
    			429
    		],
    		[
    			-6,
    			304
    		]
    	],
    	[
    		[
    			13740,
    			82958
    		],
    		[
    			154,
    			285
    		],
    		[
    			-7,
    			373
    		],
    		[
    			-473,
    			376
    		],
    		[
    			-284,
    			674
    		],
    		[
    			-173,
    			424
    		],
    		[
    			-255,
    			266
    		],
    		[
    			-187,
    			242
    		],
    		[
    			-147,
    			306
    		],
    		[
    			-279,
    			-192
    		],
    		[
    			-270,
    			-330
    		],
    		[
    			-247,
    			388
    		],
    		[
    			-194,
    			259
    		],
    		[
    			-271,
    			164
    		],
    		[
    			-273,
    			17
    		],
    		[
    			1,
    			3364
    		],
    		[
    			2,
    			2193
    		]
    	],
    	[
    		[
    			10837,
    			91767
    		],
    		[
    			518,
    			-142
    		],
    		[
    			438,
    			-285
    		],
    		[
    			289,
    			-54
    		],
    		[
    			244,
    			247
    		],
    		[
    			336,
    			184
    		],
    		[
    			413,
    			-72
    		],
    		[
    			416,
    			259
    		],
    		[
    			455,
    			148
    		],
    		[
    			191,
    			-245
    		],
    		[
    			207,
    			138
    		],
    		[
    			62,
    			278
    		],
    		[
    			192,
    			-63
    		],
    		[
    			470,
    			-530
    		],
    		[
    			369,
    			401
    		],
    		[
    			38,
    			-449
    		],
    		[
    			341,
    			97
    		],
    		[
    			105,
    			173
    		],
    		[
    			337,
    			-34
    		],
    		[
    			424,
    			-248
    		],
    		[
    			650,
    			-217
    		],
    		[
    			383,
    			-100
    		],
    		[
    			272,
    			38
    		],
    		[
    			374,
    			-300
    		],
    		[
    			-390,
    			-293
    		],
    		[
    			502,
    			-127
    		],
    		[
    			750,
    			70
    		],
    		[
    			236,
    			103
    		],
    		[
    			296,
    			-354
    		],
    		[
    			302,
    			299
    		],
    		[
    			-283,
    			251
    		],
    		[
    			179,
    			202
    		],
    		[
    			338,
    			27
    		],
    		[
    			223,
    			59
    		],
    		[
    			224,
    			-141
    		],
    		[
    			279,
    			-321
    		],
    		[
    			310,
    			47
    		],
    		[
    			491,
    			-266
    		],
    		[
    			431,
    			94
    		],
    		[
    			405,
    			-14
    		],
    		[
    			-32,
    			367
    		],
    		[
    			247,
    			103
    		],
    		[
    			431,
    			-200
    		],
    		[
    			-2,
    			-559
    		],
    		[
    			177,
    			471
    		],
    		[
    			223,
    			-16
    		],
    		[
    			126,
    			594
    		],
    		[
    			-298,
    			364
    		],
    		[
    			-324,
    			239
    		],
    		[
    			22,
    			653
    		],
    		[
    			329,
    			429
    		],
    		[
    			366,
    			-95
    		],
    		[
    			281,
    			-261
    		],
    		[
    			378,
    			-666
    		],
    		[
    			-247,
    			-290
    		],
    		[
    			517,
    			-120
    		],
    		[
    			-1,
    			-604
    		],
    		[
    			371,
    			463
    		],
    		[
    			332,
    			-380
    		],
    		[
    			-83,
    			-438
    		],
    		[
    			269,
    			-399
    		],
    		[
    			290,
    			427
    		],
    		[
    			202,
    			510
    		],
    		[
    			16,
    			649
    		],
    		[
    			394,
    			-46
    		],
    		[
    			411,
    			-87
    		],
    		[
    			373,
    			-293
    		],
    		[
    			17,
    			-293
    		],
    		[
    			-207,
    			-315
    		],
    		[
    			196,
    			-316
    		],
    		[
    			-36,
    			-288
    		],
    		[
    			-544,
    			-413
    		],
    		[
    			-386,
    			-91
    		],
    		[
    			-287,
    			178
    		],
    		[
    			-83,
    			-297
    		],
    		[
    			-268,
    			-498
    		],
    		[
    			-81,
    			-259
    		],
    		[
    			-322,
    			-399
    		],
    		[
    			-397,
    			-39
    		],
    		[
    			-220,
    			-250
    		],
    		[
    			-18,
    			-384
    		],
    		[
    			-323,
    			-74
    		],
    		[
    			-340,
    			-479
    		],
    		[
    			-301,
    			-665
    		],
    		[
    			-108,
    			-466
    		],
    		[
    			-16,
    			-686
    		],
    		[
    			409,
    			-99
    		],
    		[
    			125,
    			-553
    		],
    		[
    			130,
    			-448
    		],
    		[
    			388,
    			117
    		],
    		[
    			517,
    			-256
    		],
    		[
    			277,
    			-225
    		],
    		[
    			199,
    			-279
    		],
    		[
    			348,
    			-163
    		],
    		[
    			294,
    			-248
    		],
    		[
    			459,
    			-34
    		],
    		[
    			302,
    			-58
    		],
    		[
    			-45,
    			-511
    		],
    		[
    			86,
    			-594
    		],
    		[
    			201,
    			-661
    		],
    		[
    			414,
    			-561
    		],
    		[
    			214,
    			192
    		],
    		[
    			150,
    			607
    		],
    		[
    			-145,
    			934
    		],
    		[
    			-196,
    			311
    		],
    		[
    			445,
    			276
    		],
    		[
    			314,
    			415
    		],
    		[
    			154,
    			411
    		],
    		[
    			-23,
    			395
    		],
    		[
    			-188,
    			502
    		],
    		[
    			-338,
    			445
    		],
    		[
    			328,
    			619
    		],
    		[
    			-121,
    			535
    		],
    		[
    			-93,
    			922
    		],
    		[
    			194,
    			137
    		],
    		[
    			476,
    			-161
    		],
    		[
    			286,
    			-57
    		],
    		[
    			230,
    			155
    		],
    		[
    			258,
    			-200
    		],
    		[
    			342,
    			-343
    		],
    		[
    			85,
    			-229
    		],
    		[
    			495,
    			-45
    		],
    		[
    			-8,
    			-496
    		],
    		[
    			92,
    			-747
    		],
    		[
    			254,
    			-92
    		],
    		[
    			201,
    			-348
    		],
    		[
    			402,
    			328
    		],
    		[
    			266,
    			652
    		],
    		[
    			184,
    			274
    		],
    		[
    			216,
    			-527
    		],
    		[
    			362,
    			-754
    		],
    		[
    			307,
    			-709
    		],
    		[
    			-112,
    			-371
    		],
    		[
    			370,
    			-333
    		],
    		[
    			250,
    			-338
    		],
    		[
    			442,
    			-152
    		],
    		[
    			179,
    			-189
    		],
    		[
    			110,
    			-500
    		],
    		[
    			216,
    			-78
    		],
    		[
    			112,
    			-223
    		],
    		[
    			20,
    			-664
    		],
    		[
    			-202,
    			-222
    		],
    		[
    			-199,
    			-207
    		],
    		[
    			-458,
    			-210
    		],
    		[
    			-349,
    			-486
    		],
    		[
    			-470,
    			-96
    		],
    		[
    			-594,
    			125
    		],
    		[
    			-417,
    			4
    		],
    		[
    			-287,
    			-41
    		],
    		[
    			-233,
    			-424
    		],
    		[
    			-354,
    			-262
    		],
    		[
    			-401,
    			-782
    		],
    		[
    			-320,
    			-545
    		],
    		[
    			236,
    			97
    		],
    		[
    			446,
    			776
    		],
    		[
    			583,
    			493
    		],
    		[
    			415,
    			58
    		],
    		[
    			246,
    			-289
    		],
    		[
    			-262,
    			-397
    		],
    		[
    			88,
    			-637
    		],
    		[
    			91,
    			-446
    		],
    		[
    			361,
    			-295
    		],
    		[
    			459,
    			86
    		],
    		[
    			278,
    			664
    		],
    		[
    			19,
    			-429
    		],
    		[
    			180,
    			-214
    		],
    		[
    			-344,
    			-387
    		],
    		[
    			-615,
    			-351
    		],
    		[
    			-276,
    			-239
    		],
    		[
    			-310,
    			-426
    		],
    		[
    			-211,
    			44
    		],
    		[
    			-11,
    			500
    		],
    		[
    			483,
    			488
    		],
    		[
    			-445,
    			-19
    		],
    		[
    			-309,
    			-72
    		]
    	],
    	[
    		[
    			18287,
    			93781
    		],
    		[
    			-139,
    			-277
    		],
    		[
    			618,
    			179
    		],
    		[
    			386,
    			-298
    		],
    		[
    			314,
    			302
    		],
    		[
    			254,
    			-194
    		],
    		[
    			227,
    			-580
    		],
    		[
    			140,
    			244
    		],
    		[
    			-197,
    			606
    		],
    		[
    			244,
    			86
    		],
    		[
    			276,
    			-94
    		],
    		[
    			311,
    			-239
    		],
    		[
    			175,
    			-575
    		],
    		[
    			86,
    			-417
    		],
    		[
    			466,
    			-293
    		],
    		[
    			502,
    			-279
    		],
    		[
    			-31,
    			-260
    		],
    		[
    			-456,
    			-48
    		],
    		[
    			178,
    			-227
    		],
    		[
    			-94,
    			-217
    		],
    		[
    			-503,
    			93
    		],
    		[
    			-478,
    			160
    		],
    		[
    			-322,
    			-36
    		],
    		[
    			-522,
    			-201
    		],
    		[
    			-704,
    			-88
    		],
    		[
    			-494,
    			-56
    		],
    		[
    			-151,
    			279
    		],
    		[
    			-379,
    			161
    		],
    		[
    			-246,
    			-66
    		],
    		[
    			-343,
    			468
    		],
    		[
    			185,
    			62
    		],
    		[
    			429,
    			101
    		],
    		[
    			392,
    			-26
    		],
    		[
    			362,
    			103
    		],
    		[
    			-537,
    			138
    		],
    		[
    			-594,
    			-47
    		],
    		[
    			-394,
    			12
    		],
    		[
    			-146,
    			217
    		],
    		[
    			644,
    			237
    		],
    		[
    			-428,
    			-9
    		],
    		[
    			-485,
    			156
    		],
    		[
    			233,
    			443
    		],
    		[
    			193,
    			235
    		],
    		[
    			744,
    			359
    		],
    		[
    			284,
    			-114
    		]
    	],
    	[
    		[
    			20972,
    			93958
    		],
    		[
    			-244,
    			-390
    		],
    		[
    			-434,
    			413
    		],
    		[
    			95,
    			83
    		],
    		[
    			372,
    			24
    		],
    		[
    			211,
    			-130
    		]
    	],
    	[
    		[
    			28794,
    			93770
    		],
    		[
    			25,
    			-163
    		],
    		[
    			-296,
    			17
    		],
    		[
    			-299,
    			13
    		],
    		[
    			-304,
    			-80
    		],
    		[
    			-80,
    			36
    		],
    		[
    			-306,
    			313
    		],
    		[
    			12,
    			213
    		],
    		[
    			133,
    			39
    		],
    		[
    			636,
    			-63
    		],
    		[
    			479,
    			-325
    		]
    	],
    	[
    		[
    			25955,
    			93803
    		],
    		[
    			219,
    			-369
    		],
    		[
    			256,
    			477
    		],
    		[
    			704,
    			242
    		],
    		[
    			477,
    			-611
    		],
    		[
    			-42,
    			-387
    		],
    		[
    			550,
    			172
    		],
    		[
    			263,
    			235
    		],
    		[
    			616,
    			-299
    		],
    		[
    			383,
    			-282
    		],
    		[
    			36,
    			-258
    		],
    		[
    			515,
    			134
    		],
    		[
    			290,
    			-376
    		],
    		[
    			670,
    			-234
    		],
    		[
    			242,
    			-238
    		],
    		[
    			263,
    			-553
    		],
    		[
    			-510,
    			-275
    		],
    		[
    			654,
    			-386
    		],
    		[
    			441,
    			-130
    		],
    		[
    			400,
    			-543
    		],
    		[
    			437,
    			-39
    		],
    		[
    			-87,
    			-414
    		],
    		[
    			-487,
    			-687
    		],
    		[
    			-342,
    			253
    		],
    		[
    			-437,
    			568
    		],
    		[
    			-359,
    			-74
    		],
    		[
    			-35,
    			-338
    		],
    		[
    			292,
    			-344
    		],
    		[
    			377,
    			-272
    		],
    		[
    			114,
    			-157
    		],
    		[
    			181,
    			-584
    		],
    		[
    			-96,
    			-425
    		],
    		[
    			-350,
    			160
    		],
    		[
    			-697,
    			473
    		],
    		[
    			393,
    			-509
    		],
    		[
    			289,
    			-357
    		],
    		[
    			45,
    			-206
    		],
    		[
    			-753,
    			236
    		],
    		[
    			-596,
    			343
    		],
    		[
    			-337,
    			287
    		],
    		[
    			97,
    			167
    		],
    		[
    			-414,
    			304
    		],
    		[
    			-405,
    			286
    		],
    		[
    			5,
    			-171
    		],
    		[
    			-803,
    			-94
    		],
    		[
    			-235,
    			203
    		],
    		[
    			183,
    			435
    		],
    		[
    			522,
    			10
    		],
    		[
    			571,
    			76
    		],
    		[
    			-92,
    			211
    		],
    		[
    			96,
    			294
    		],
    		[
    			360,
    			576
    		],
    		[
    			-77,
    			261
    		],
    		[
    			-107,
    			203
    		],
    		[
    			-425,
    			286
    		],
    		[
    			-563,
    			201
    		],
    		[
    			178,
    			150
    		],
    		[
    			-294,
    			367
    		],
    		[
    			-245,
    			34
    		],
    		[
    			-219,
    			201
    		],
    		[
    			-149,
    			-175
    		],
    		[
    			-503,
    			-76
    		],
    		[
    			-1011,
    			132
    		],
    		[
    			-588,
    			174
    		],
    		[
    			-450,
    			89
    		],
    		[
    			-231,
    			207
    		],
    		[
    			290,
    			270
    		],
    		[
    			-394,
    			2
    		],
    		[
    			-88,
    			599
    		],
    		[
    			213,
    			528
    		],
    		[
    			286,
    			241
    		],
    		[
    			717,
    			158
    		],
    		[
    			-204,
    			-382
    		]
    	],
    	[
    		[
    			22123,
    			94208
    		],
    		[
    			331,
    			-124
    		],
    		[
    			496,
    			75
    		],
    		[
    			72,
    			-172
    		],
    		[
    			-259,
    			-283
    		],
    		[
    			420,
    			-254
    		],
    		[
    			-50,
    			-532
    		],
    		[
    			-455,
    			-229
    		],
    		[
    			-268,
    			50
    		],
    		[
    			-192,
    			225
    		],
    		[
    			-690,
    			456
    		],
    		[
    			5,
    			189
    		],
    		[
    			567,
    			-73
    		],
    		[
    			-306,
    			386
    		],
    		[
    			329,
    			286
    		]
    	],
    	[
    		[
    			24112,
    			93575
    		],
    		[
    			-298,
    			-442
    		],
    		[
    			-317,
    			22
    		],
    		[
    			-173,
    			519
    		],
    		[
    			4,
    			294
    		],
    		[
    			145,
    			251
    		],
    		[
    			276,
    			161
    		],
    		[
    			579,
    			-20
    		],
    		[
    			530,
    			-144
    		],
    		[
    			-415,
    			-526
    		],
    		[
    			-331,
    			-115
    		]
    	],
    	[
    		[
    			16539,
    			92755
    		],
    		[
    			-731,
    			-285
    		],
    		[
    			-147,
    			259
    		],
    		[
    			-641,
    			312
    		],
    		[
    			119,
    			250
    		],
    		[
    			192,
    			432
    		],
    		[
    			241,
    			388
    		],
    		[
    			-272,
    			362
    		],
    		[
    			939,
    			93
    		],
    		[
    			397,
    			-123
    		],
    		[
    			709,
    			-33
    		],
    		[
    			270,
    			-171
    		],
    		[
    			298,
    			-249
    		],
    		[
    			-349,
    			-149
    		],
    		[
    			-681,
    			-415
    		],
    		[
    			-344,
    			-414
    		],
    		[
    			0,
    			-257
    		]
    	],
    	[
    		[
    			23996,
    			94879
    		],
    		[
    			-151,
    			-229
    		],
    		[
    			-403,
    			44
    		],
    		[
    			-337,
    			155
    		],
    		[
    			148,
    			266
    		],
    		[
    			399,
    			159
    		],
    		[
    			243,
    			-208
    		],
    		[
    			101,
    			-187
    		]
    	],
    	[
    		[
    			22639,
    			95907
    		],
    		[
    			212,
    			-273
    		],
    		[
    			9,
    			-303
    		],
    		[
    			-127,
    			-440
    		],
    		[
    			-458,
    			-60
    		],
    		[
    			-298,
    			94
    		],
    		[
    			5,
    			345
    		],
    		[
    			-455,
    			-46
    		],
    		[
    			-18,
    			457
    		],
    		[
    			299,
    			-18
    		],
    		[
    			419,
    			201
    		],
    		[
    			390,
    			-34
    		],
    		[
    			22,
    			77
    		]
    	],
    	[
    		[
    			19941,
    			95601
    		],
    		[
    			109,
    			-210
    		],
    		[
    			247,
    			99
    		],
    		[
    			291,
    			-26
    		],
    		[
    			49,
    			-289
    		],
    		[
    			-169,
    			-281
    		],
    		[
    			-940,
    			-91
    		],
    		[
    			-701,
    			-256
    		],
    		[
    			-423,
    			-14
    		],
    		[
    			-35,
    			193
    		],
    		[
    			577,
    			261
    		],
    		[
    			-1255,
    			-70
    		],
    		[
    			-389,
    			106
    		],
    		[
    			379,
    			577
    		],
    		[
    			262,
    			165
    		],
    		[
    			782,
    			-199
    		],
    		[
    			493,
    			-350
    		],
    		[
    			485,
    			-45
    		],
    		[
    			-397,
    			565
    		],
    		[
    			255,
    			215
    		],
    		[
    			286,
    			-68
    		],
    		[
    			94,
    			-282
    		]
    	],
    	[
    		[
    			23699,
    			96131
    		],
    		[
    			308,
    			-190
    		],
    		[
    			547,
    			1
    		],
    		[
    			240,
    			-194
    		],
    		[
    			-64,
    			-222
    		],
    		[
    			319,
    			-134
    		],
    		[
    			177,
    			-140
    		],
    		[
    			374,
    			-26
    		],
    		[
    			406,
    			-50
    		],
    		[
    			441,
    			128
    		],
    		[
    			566,
    			51
    		],
    		[
    			451,
    			-42
    		],
    		[
    			298,
    			-223
    		],
    		[
    			62,
    			-244
    		],
    		[
    			-174,
    			-157
    		],
    		[
    			-414,
    			-127
    		],
    		[
    			-355,
    			72
    		],
    		[
    			-797,
    			-91
    		],
    		[
    			-570,
    			-11
    		],
    		[
    			-449,
    			73
    		],
    		[
    			-738,
    			190
    		],
    		[
    			-96,
    			325
    		],
    		[
    			-34,
    			293
    		],
    		[
    			-279,
    			258
    		],
    		[
    			-574,
    			72
    		],
    		[
    			-322,
    			183
    		],
    		[
    			104,
    			242
    		],
    		[
    			573,
    			-37
    		]
    	],
    	[
    		[
    			17722,
    			96454
    		],
    		[
    			-38,
    			-454
    		],
    		[
    			-214,
    			-205
    		],
    		[
    			-259,
    			-29
    		],
    		[
    			-517,
    			-252
    		],
    		[
    			-444,
    			-91
    		],
    		[
    			-377,
    			128
    		],
    		[
    			472,
    			442
    		],
    		[
    			570,
    			383
    		],
    		[
    			426,
    			-9
    		],
    		[
    			381,
    			87
    		]
    	],
    	[
    		[
    			23933,
    			96380
    		],
    		[
    			-126,
    			-17
    		],
    		[
    			-521,
    			38
    		],
    		[
    			-74,
    			165
    		],
    		[
    			559,
    			-9
    		],
    		[
    			195,
    			-109
    		],
    		[
    			-33,
    			-68
    		]
    	],
    	[
    		[
    			19392,
    			96485
    		],
    		[
    			-518,
    			-170
    		],
    		[
    			-411,
    			191
    		],
    		[
    			224,
    			188
    		],
    		[
    			406,
    			60
    		],
    		[
    			392,
    			-92
    		],
    		[
    			-93,
    			-177
    		]
    	],
    	[
    		[
    			19538,
    			97019
    		],
    		[
    			-339,
    			-115
    		],
    		[
    			-461,
    			1
    		],
    		[
    			5,
    			84
    		],
    		[
    			285,
    			177
    		],
    		[
    			149,
    			-27
    		],
    		[
    			361,
    			-120
    		]
    	],
    	[
    		[
    			23380,
    			96697
    		],
    		[
    			-411,
    			-122
    		],
    		[
    			-226,
    			138
    		],
    		[
    			-119,
    			221
    		],
    		[
    			-22,
    			245
    		],
    		[
    			360,
    			-24
    		],
    		[
    			162,
    			-39
    		],
    		[
    			332,
    			-205
    		],
    		[
    			-76,
    			-214
    		]
    	],
    	[
    		[
    			22205,
    			96856
    		],
    		[
    			108,
    			-247
    		],
    		[
    			-453,
    			66
    		],
    		[
    			-457,
    			192
    		],
    		[
    			-619,
    			21
    		],
    		[
    			268,
    			176
    		],
    		[
    			-335,
    			142
    		],
    		[
    			-21,
    			227
    		],
    		[
    			546,
    			-81
    		],
    		[
    			751,
    			-215
    		],
    		[
    			212,
    			-281
    		]
    	],
    	[
    		[
    			25828,
    			97644
    		],
    		[
    			334,
    			-190
    		],
    		[
    			-381,
    			-176
    		],
    		[
    			-513,
    			-445
    		],
    		[
    			-492,
    			-42
    		],
    		[
    			-575,
    			76
    		],
    		[
    			-299,
    			240
    		],
    		[
    			4,
    			215
    		],
    		[
    			220,
    			157
    		],
    		[
    			-508,
    			-4
    		],
    		[
    			-306,
    			196
    		],
    		[
    			-176,
    			268
    		],
    		[
    			193,
    			262
    		],
    		[
    			192,
    			180
    		],
    		[
    			285,
    			42
    		],
    		[
    			-122,
    			135
    		],
    		[
    			646,
    			30
    		],
    		[
    			355,
    			-315
    		],
    		[
    			468,
    			-127
    		],
    		[
    			455,
    			-112
    		],
    		[
    			220,
    			-390
    		]
    	],
    	[
    		[
    			30972,
    			99681
    		],
    		[
    			742,
    			-47
    		],
    		[
    			597,
    			-75
    		],
    		[
    			508,
    			-161
    		],
    		[
    			-12,
    			-157
    		],
    		[
    			-678,
    			-257
    		],
    		[
    			-672,
    			-119
    		],
    		[
    			-251,
    			-133
    		],
    		[
    			605,
    			3
    		],
    		[
    			-656,
    			-358
    		],
    		[
    			-452,
    			-167
    		],
    		[
    			-476,
    			-483
    		],
    		[
    			-573,
    			-98
    		],
    		[
    			-177,
    			-120
    		],
    		[
    			-841,
    			-64
    		],
    		[
    			383,
    			-74
    		],
    		[
    			-192,
    			-105
    		],
    		[
    			230,
    			-292
    		],
    		[
    			-264,
    			-202
    		],
    		[
    			-429,
    			-167
    		],
    		[
    			-132,
    			-232
    		],
    		[
    			-388,
    			-176
    		],
    		[
    			39,
    			-134
    		],
    		[
    			475,
    			23
    		],
    		[
    			6,
    			-144
    		],
    		[
    			-742,
    			-355
    		],
    		[
    			-726,
    			163
    		],
    		[
    			-816,
    			-91
    		],
    		[
    			-414,
    			71
    		],
    		[
    			-525,
    			31
    		],
    		[
    			-35,
    			284
    		],
    		[
    			514,
    			133
    		],
    		[
    			-137,
    			427
    		],
    		[
    			170,
    			41
    		],
    		[
    			742,
    			-255
    		],
    		[
    			-379,
    			379
    		],
    		[
    			-450,
    			113
    		],
    		[
    			225,
    			229
    		],
    		[
    			492,
    			141
    		],
    		[
    			79,
    			206
    		],
    		[
    			-392,
    			231
    		],
    		[
    			-118,
    			304
    		],
    		[
    			759,
    			-26
    		],
    		[
    			220,
    			-64
    		],
    		[
    			433,
    			216
    		],
    		[
    			-625,
    			68
    		],
    		[
    			-972,
    			-38
    		],
    		[
    			-491,
    			201
    		],
    		[
    			-232,
    			239
    		],
    		[
    			-324,
    			173
    		],
    		[
    			-61,
    			202
    		],
    		[
    			413,
    			112
    		],
    		[
    			324,
    			19
    		],
    		[
    			545,
    			96
    		],
    		[
    			409,
    			220
    		],
    		[
    			344,
    			-30
    		],
    		[
    			300,
    			-166
    		],
    		[
    			211,
    			319
    		],
    		[
    			367,
    			95
    		],
    		[
    			498,
    			65
    		],
    		[
    			849,
    			24
    		],
    		[
    			148,
    			-63
    		],
    		[
    			802,
    			100
    		],
    		[
    			601,
    			-38
    		],
    		[
    			602,
    			-37
    		]
    	],
    	[
    		[
    			52900,
    			78285
    		],
    		[
    			-22,
    			-242
    		],
    		[
    			-122,
    			-100
    		],
    		[
    			-206,
    			75
    		],
    		[
    			-60,
    			-239
    		],
    		[
    			-132,
    			-19
    		],
    		[
    			-48,
    			94
    		],
    		[
    			-156,
    			-200
    		],
    		[
    			-134,
    			-28
    		],
    		[
    			-120,
    			126
    		]
    	],
    	[
    		[
    			51900,
    			77752
    		],
    		[
    			-95,
    			259
    		],
    		[
    			-133,
    			-92
    		],
    		[
    			5,
    			267
    		],
    		[
    			203,
    			332
    		],
    		[
    			-9,
    			150
    		],
    		[
    			126,
    			-54
    		],
    		[
    			77,
    			101
    		]
    	],
    	[
    		[
    			52074,
    			78715
    		],
    		[
    			236,
    			-4
    		],
    		[
    			57,
    			128
    		],
    		[
    			298,
    			-181
    		]
    	],
    	[
    		[
    			31400,
    			18145
    		],
    		[
    			-92,
    			-239
    		],
    		[
    			-238,
    			-183
    		],
    		[
    			-137,
    			19
    		],
    		[
    			-164,
    			48
    		],
    		[
    			-202,
    			177
    		],
    		[
    			-291,
    			86
    		],
    		[
    			-350,
    			330
    		],
    		[
    			-283,
    			317
    		],
    		[
    			-383,
    			662
    		],
    		[
    			229,
    			-124
    		],
    		[
    			390,
    			-395
    		],
    		[
    			369,
    			-212
    		],
    		[
    			143,
    			271
    		],
    		[
    			90,
    			405
    		],
    		[
    			256,
    			244
    		],
    		[
    			198,
    			-70
    		]
    	],
    	[
    		[
    			30952,
    			19680
    		],
    		[
    			-247,
    			4
    		],
    		[
    			-134,
    			-145
    		],
    		[
    			-250,
    			-213
    		],
    		[
    			-45,
    			-552
    		],
    		[
    			-118,
    			-14
    		],
    		[
    			-313,
    			192
    		],
    		[
    			-318,
    			412
    		],
    		[
    			-346,
    			338
    		],
    		[
    			-87,
    			374
    		],
    		[
    			79,
    			346
    		],
    		[
    			-140,
    			393
    		],
    		[
    			-36,
    			1007
    		],
    		[
    			119,
    			568
    		],
    		[
    			293,
    			457
    		],
    		[
    			-422,
    			172
    		],
    		[
    			265,
    			522
    		],
    		[
    			94,
    			982
    		],
    		[
    			309,
    			-208
    		],
    		[
    			145,
    			1224
    		],
    		[
    			-186,
    			157
    		],
    		[
    			-87,
    			-738
    		],
    		[
    			-175,
    			83
    		],
    		[
    			87,
    			845
    		],
    		[
    			95,
    			1095
    		],
    		[
    			127,
    			404
    		],
    		[
    			-80,
    			576
    		],
    		[
    			-22,
    			666
    		],
    		[
    			117,
    			19
    		],
    		[
    			170,
    			954
    		],
    		[
    			192,
    			945
    		],
    		[
    			118,
    			881
    		],
    		[
    			-64,
    			885
    		],
    		[
    			83,
    			487
    		],
    		[
    			-34,
    			730
    		],
    		[
    			163,
    			721
    		],
    		[
    			50,
    			1143
    		],
    		[
    			89,
    			1227
    		],
    		[
    			87,
    			1321
    		],
    		[
    			-20,
    			967
    		],
    		[
    			-58,
    			832
    		]
    	],
    	[
    		[
    			30452,
    			39739
    		],
    		[
    			143,
    			151
    		],
    		[
    			74,
    			303
    		]
    	],
    	[
    		[
    			80649,
    			61615
    		],
    		[
    			-240,
    			-284
    		],
    		[
    			-228,
    			183
    		],
    		[
    			-8,
    			509
    		],
    		[
    			137,
    			267
    		],
    		[
    			304,
    			166
    		],
    		[
    			159,
    			-14
    		],
    		[
    			62,
    			-226
    		],
    		[
    			-122,
    			-260
    		],
    		[
    			-64,
    			-341
    		]
    	],
    	[
    		[
    			86288,
    			75628
    		],
    		[
    			-179,
    			348
    		],
    		[
    			-111,
    			-331
    		],
    		[
    			-429,
    			-254
    		],
    		[
    			44,
    			-312
    		],
    		[
    			-241,
    			22
    		],
    		[
    			-131,
    			185
    		],
    		[
    			-191,
    			-419
    		],
    		[
    			-306,
    			-318
    		],
    		[
    			-227,
    			-379
    		]
    	],
    	[
    		[
    			84517,
    			74170
    		],
    		[
    			-388,
    			-171
    		],
    		[
    			-204,
    			-277
    		],
    		[
    			-300,
    			-161
    		],
    		[
    			148,
    			274
    		],
    		[
    			-58,
    			230
    		],
    		[
    			220,
    			397
    		],
    		[
    			-147,
    			310
    		],
    		[
    			-242,
    			-209
    		],
    		[
    			-314,
    			-411
    		],
    		[
    			-171,
    			-381
    		],
    		[
    			-272,
    			-29
    		],
    		[
    			-142,
    			-275
    		],
    		[
    			147,
    			-400
    		],
    		[
    			227,
    			-97
    		],
    		[
    			9,
    			-265
    		],
    		[
    			220,
    			-173
    		],
    		[
    			311,
    			422
    		],
    		[
    			247,
    			-230
    		],
    		[
    			179,
    			-15
    		],
    		[
    			45,
    			-310
    		],
    		[
    			-393,
    			-165
    		],
    		[
    			-130,
    			-319
    		],
    		[
    			-270,
    			-296
    		],
    		[
    			-142,
    			-414
    		],
    		[
    			299,
    			-325
    		],
    		[
    			109,
    			-581
    		],
    		[
    			169,
    			-541
    		],
    		[
    			189,
    			-454
    		],
    		[
    			-5,
    			-439
    		],
    		[
    			-174,
    			-161
    		],
    		[
    			66,
    			-315
    		],
    		[
    			164,
    			-184
    		],
    		[
    			-43,
    			-481
    		],
    		[
    			-71,
    			-468
    		],
    		[
    			-155,
    			-53
    		],
    		[
    			-203,
    			-640
    		],
    		[
    			-225,
    			-775
    		],
    		[
    			-258,
    			-705
    		],
    		[
    			-382,
    			-545
    		],
    		[
    			-386,
    			-498
    		],
    		[
    			-313,
    			-68
    		],
    		[
    			-170,
    			-262
    		],
    		[
    			-96,
    			192
    		],
    		[
    			-157,
    			-294
    		],
    		[
    			-388,
    			-296
    		],
    		[
    			-294,
    			-90
    		],
    		[
    			-95,
    			-624
    		],
    		[
    			-154,
    			-35
    		],
    		[
    			-73,
    			429
    		],
    		[
    			66,
    			228
    		],
    		[
    			-373,
    			189
    		],
    		[
    			-131,
    			-96
    		]
    	],
    	[
    		[
    			80013,
    			63313
    		],
    		[
    			-280,
    			154
    		],
    		[
    			-132,
    			240
    		],
    		[
    			44,
    			340
    		],
    		[
    			-254,
    			108
    		],
    		[
    			-134,
    			222
    		],
    		[
    			-236,
    			-315
    		],
    		[
    			-271,
    			-68
    		],
    		[
    			-221,
    			3
    		],
    		[
    			-149,
    			-145
    		]
    	],
    	[
    		[
    			78380,
    			63852
    		],
    		[
    			-144,
    			-86
    		],
    		[
    			42,
    			-676
    		],
    		[
    			-148,
    			16
    		],
    		[
    			-25,
    			139
    		]
    	],
    	[
    		[
    			78105,
    			63245
    		],
    		[
    			-9,
    			244
    		],
    		[
    			-203,
    			-172
    		],
    		[
    			-121,
    			109
    		],
    		[
    			-206,
    			222
    		],
    		[
    			81,
    			490
    		],
    		[
    			-176,
    			115
    		],
    		[
    			-66,
    			544
    		],
    		[
    			-293,
    			-98
    		],
    		[
    			33,
    			701
    		],
    		[
    			263,
    			493
    		],
    		[
    			11,
    			487
    		],
    		[
    			-8,
    			452
    		],
    		[
    			-121,
    			141
    		],
    		[
    			-93,
    			348
    		],
    		[
    			-162,
    			-44
    		]
    	],
    	[
    		[
    			77035,
    			67277
    		],
    		[
    			-300,
    			89
    		],
    		[
    			94,
    			248
    		],
    		[
    			-130,
    			367
    		],
    		[
    			-198,
    			-249
    		],
    		[
    			-233,
    			145
    		],
    		[
    			-321,
    			-376
    		],
    		[
    			-252,
    			-439
    		],
    		[
    			-224,
    			-74
    		]
    	],
    	[
    		[
    			74670,
    			66709
    		],
    		[
    			-23,
    			465
    		],
    		[
    			-170,
    			-124
    		]
    	],
    	[
    		[
    			74477,
    			67050
    		],
    		[
    			-324,
    			57
    		],
    		[
    			-314,
    			136
    		],
    		[
    			-225,
    			259
    		],
    		[
    			-216,
    			117
    		],
    		[
    			-93,
    			284
    		],
    		[
    			-157,
    			84
    		],
    		[
    			-280,
    			385
    		],
    		[
    			-223,
    			182
    		],
    		[
    			-115,
    			-141
    		]
    	],
    	[
    		[
    			72530,
    			68413
    		],
    		[
    			-386,
    			413
    		],
    		[
    			-273,
    			374
    		],
    		[
    			-78,
    			651
    		],
    		[
    			200,
    			-79
    		],
    		[
    			9,
    			301
    		],
    		[
    			-111,
    			303
    		],
    		[
    			28,
    			482
    		],
    		[
    			-298,
    			692
    		]
    	],
    	[
    		[
    			71621,
    			71550
    		],
    		[
    			-457,
    			239
    		],
    		[
    			-82,
    			454
    		],
    		[
    			-205,
    			276
    		]
    	],
    	[
    		[
    			70827,
    			72688
    		],
    		[
    			-42,
    			337
    		],
    		[
    			10,
    			230
    		],
    		[
    			-169,
    			134
    		],
    		[
    			-91,
    			-59
    		],
    		[
    			-70,
    			546
    		]
    	],
    	[
    		[
    			70465,
    			73876
    		],
    		[
    			79,
    			136
    		],
    		[
    			-39,
    			138
    		],
    		[
    			266,
    			279
    		],
    		[
    			192,
    			116
    		],
    		[
    			294,
    			-80
    		],
    		[
    			105,
    			378
    		],
    		[
    			356,
    			70
    		],
    		[
    			99,
    			234
    		],
    		[
    			438,
    			320
    		],
    		[
    			39,
    			134
    		]
    	],
    	[
    		[
    			72294,
    			75601
    		],
    		[
    			-22,
    			337
    		],
    		[
    			190,
    			154
    		],
    		[
    			-250,
    			1026
    		],
    		[
    			550,
    			236
    		],
    		[
    			143,
    			131
    		],
    		[
    			200,
    			1058
    		],
    		[
    			551,
    			-194
    		],
    		[
    			155,
    			267
    		],
    		[
    			13,
    			592
    		],
    		[
    			230,
    			56
    		],
    		[
    			212,
    			393
    		]
    	],
    	[
    		[
    			74266,
    			79657
    		],
    		[
    			109,
    			49
    		]
    	],
    	[
    		[
    			74375,
    			79706
    		],
    		[
    			73,
    			-413
    		],
    		[
    			233,
    			-313
    		],
    		[
    			396,
    			-222
    		],
    		[
    			192,
    			-476
    		],
    		[
    			-107,
    			-690
    		],
    		[
    			100,
    			-256
    		],
    		[
    			330,
    			-101
    		],
    		[
    			374,
    			-83
    		],
    		[
    			336,
    			-368
    		],
    		[
    			171,
    			-66
    		],
    		[
    			127,
    			-544
    		],
    		[
    			163,
    			-351
    		],
    		[
    			306,
    			14
    		],
    		[
    			574,
    			-133
    		],
    		[
    			369,
    			82
    		],
    		[
    			274,
    			-88
    		],
    		[
    			411,
    			-359
    		],
    		[
    			336,
    			1
    		],
    		[
    			123,
    			-184
    		],
    		[
    			324,
    			318
    		],
    		[
    			448,
    			205
    		],
    		[
    			417,
    			22
    		],
    		[
    			324,
    			208
    		],
    		[
    			200,
    			316
    		],
    		[
    			194,
    			199
    		],
    		[
    			-45,
    			195
    		],
    		[
    			-89,
    			227
    		],
    		[
    			146,
    			381
    		],
    		[
    			156,
    			-53
    		],
    		[
    			286,
    			-120
    		],
    		[
    			277,
    			313
    		],
    		[
    			423,
    			229
    		],
    		[
    			204,
    			391
    		],
    		[
    			195,
    			168
    		],
    		[
    			404,
    			78
    		],
    		[
    			219,
    			-66
    		],
    		[
    			30,
    			210
    		],
    		[
    			-251,
    			413
    		],
    		[
    			-223,
    			189
    		],
    		[
    			-214,
    			-219
    		],
    		[
    			-274,
    			92
    		],
    		[
    			-157,
    			-74
    		],
    		[
    			-72,
    			241
    		],
    		[
    			197,
    			590
    		],
    		[
    			135,
    			446
    		]
    	],
    	[
    		[
    			82410,
    			80055
    		],
    		[
    			333,
    			-223
    		],
    		[
    			392,
    			373
    		],
    		[
    			-3,
    			260
    		],
    		[
    			251,
    			627
    		],
    		[
    			155,
    			189
    		],
    		[
    			-4,
    			326
    		],
    		[
    			-152,
    			141
    		],
    		[
    			229,
    			294
    		],
    		[
    			345,
    			106
    		],
    		[
    			369,
    			16
    		],
    		[
    			415,
    			-176
    		],
    		[
    			244,
    			-217
    		],
    		[
    			172,
    			-596
    		],
    		[
    			104,
    			-254
    		],
    		[
    			97,
    			-363
    		],
    		[
    			103,
    			-579
    		],
    		[
    			483,
    			-189
    		],
    		[
    			329,
    			-420
    		],
    		[
    			112,
    			-555
    		],
    		[
    			423,
    			-1
    		],
    		[
    			240,
    			233
    		],
    		[
    			459,
    			175
    		],
    		[
    			-146,
    			-532
    		],
    		[
    			-107,
    			-216
    		],
    		[
    			-96,
    			-647
    		],
    		[
    			-186,
    			-575
    		],
    		[
    			-338,
    			104
    		],
    		[
    			-238,
    			-208
    		],
    		[
    			73,
    			-506
    		],
    		[
    			-40,
    			-698
    		],
    		[
    			-142,
    			-16
    		],
    		[
    			2,
    			-300
    		]
    	],
    	[
    		[
    			49206,
    			53531
    		],
    		[
    			-126,
    			-7
    		],
    		[
    			-194,
    			116
    		],
    		[
    			-178,
    			-7
    		],
    		[
    			-329,
    			-103
    		],
    		[
    			-193,
    			-170
    		],
    		[
    			-275,
    			-217
    		],
    		[
    			-54,
    			15
    		]
    	],
    	[
    		[
    			47857,
    			53158
    		],
    		[
    			22,
    			487
    		],
    		[
    			26,
    			74
    		],
    		[
    			-8,
    			233
    		],
    		[
    			-118,
    			247
    		],
    		[
    			-88,
    			40
    		],
    		[
    			-81,
    			162
    		],
    		[
    			60,
    			262
    		],
    		[
    			-28,
    			286
    		],
    		[
    			13,
    			172
    		]
    	],
    	[
    		[
    			47655,
    			55121
    		],
    		[
    			44,
    			0
    		],
    		[
    			17,
    			258
    		],
    		[
    			-22,
    			114
    		],
    		[
    			27,
    			82
    		],
    		[
    			103,
    			71
    		],
    		[
    			-69,
    			473
    		],
    		[
    			-64,
    			245
    		],
    		[
    			23,
    			200
    		],
    		[
    			55,
    			46
    		]
    	],
    	[
    		[
    			47769,
    			56610
    		],
    		[
    			36,
    			54
    		],
    		[
    			77,
    			-89
    		],
    		[
    			215,
    			-5
    		],
    		[
    			51,
    			172
    		],
    		[
    			48,
    			-11
    		],
    		[
    			80,
    			67
    		],
    		[
    			43,
    			-253
    		],
    		[
    			65,
    			74
    		],
    		[
    			114,
    			88
    		]
    	],
    	[
    		[
    			49214,
    			56277
    		],
    		[
    			74,
    			-841
    		],
    		[
    			-117,
    			-496
    		],
    		[
    			-73,
    			-667
    		],
    		[
    			121,
    			-509
    		],
    		[
    			-13,
    			-233
    		]
    	],
    	[
    		[
    			53632,
    			51919
    		],
    		[
    			-35,
    			32
    		],
    		[
    			-164,
    			-76
    		],
    		[
    			-169,
    			79
    		],
    		[
    			-132,
    			-38
    		]
    	],
    	[
    		[
    			53132,
    			51916
    		],
    		[
    			-452,
    			13
    		]
    	],
    	[
    		[
    			52680,
    			51929
    		],
    		[
    			40,
    			466
    		],
    		[
    			-108,
    			391
    		],
    		[
    			-127,
    			100
    		],
    		[
    			-56,
    			265
    		],
    		[
    			-72,
    			85
    		],
    		[
    			4,
    			163
    		]
    	],
    	[
    		[
    			52361,
    			53399
    		],
    		[
    			71,
    			418
    		],
    		[
    			132,
    			570
    		],
    		[
    			81,
    			6
    		],
    		[
    			165,
    			345
    		],
    		[
    			105,
    			10
    		],
    		[
    			156,
    			-243
    		],
    		[
    			191,
    			199
    		],
    		[
    			26,
    			246
    		],
    		[
    			63,
    			238
    		],
    		[
    			43,
    			299
    		],
    		[
    			148,
    			243
    		],
    		[
    			56,
    			414
    		],
    		[
    			59,
    			132
    		],
    		[
    			39,
    			307
    		],
    		[
    			74,
    			377
    		],
    		[
    			234,
    			457
    		],
    		[
    			14,
    			196
    		],
    		[
    			31,
    			107
    		],
    		[
    			-110,
    			235
    		]
    	],
    	[
    		[
    			53939,
    			57955
    		],
    		[
    			9,
    			188
    		],
    		[
    			78,
    			34
    		]
    	],
    	[
    		[
    			54026,
    			58177
    		],
    		[
    			111,
    			-378
    		],
    		[
    			18,
    			-392
    		],
    		[
    			-10,
    			-393
    		],
    		[
    			151,
    			-537
    		],
    		[
    			-155,
    			6
    		],
    		[
    			-78,
    			-42
    		],
    		[
    			-127,
    			60
    		],
    		[
    			-60,
    			-279
    		],
    		[
    			164,
    			-345
    		],
    		[
    			121,
    			-100
    		],
    		[
    			39,
    			-245
    		],
    		[
    			87,
    			-407
    		],
    		[
    			-43,
    			-160
    		]
    	],
    	[
    		[
    			54447,
    			51919
    		],
    		[
    			-20,
    			-319
    		],
    		[
    			-220,
    			140
    		],
    		[
    			-225,
    			156
    		],
    		[
    			-350,
    			23
    		]
    	],
    	[
    		[
    			58564,
    			52653
    		],
    		[
    			-16,
    			-691
    		],
    		[
    			111,
    			-80
    		],
    		[
    			-89,
    			-210
    		],
    		[
    			-107,
    			-157
    		],
    		[
    			-106,
    			-308
    		],
    		[
    			-59,
    			-274
    		],
    		[
    			-15,
    			-475
    		],
    		[
    			-65,
    			-225
    		],
    		[
    			-2,
    			-446
    		]
    	],
    	[
    		[
    			58216,
    			49787
    		],
    		[
    			-80,
    			-165
    		],
    		[
    			-10,
    			-351
    		],
    		[
    			-38,
    			-46
    		],
    		[
    			-26,
    			-323
    		]
    	],
    	[
    		[
    			58149,
    			47921
    		],
    		[
    			50,
    			-544
    		],
    		[
    			-27,
    			-307
    		]
    	],
    	[
    		[
    			58172,
    			47070
    		],
    		[
    			55,
    			-343
    		],
    		[
    			161,
    			-330
    		]
    	],
    	[
    		[
    			58388,
    			46397
    		],
    		[
    			150,
    			-745
    		]
    	],
    	[
    		[
    			58538,
    			45652
    		],
    		[
    			-109,
    			60
    		],
    		[
    			-373,
    			-99
    		],
    		[
    			-75,
    			-71
    		],
    		[
    			-79,
    			-377
    		],
    		[
    			62,
    			-261
    		],
    		[
    			-49,
    			-699
    		],
    		[
    			-34,
    			-593
    		],
    		[
    			75,
    			-105
    		],
    		[
    			194,
    			-230
    		],
    		[
    			76,
    			107
    		],
    		[
    			23,
    			-637
    		],
    		[
    			-212,
    			5
    		],
    		[
    			-114,
    			325
    		],
    		[
    			-103,
    			252
    		],
    		[
    			-213,
    			82
    		],
    		[
    			-62,
    			310
    		],
    		[
    			-170,
    			-187
    		],
    		[
    			-222,
    			83
    		],
    		[
    			-93,
    			268
    		],
    		[
    			-176,
    			55
    		],
    		[
    			-131,
    			-15
    		],
    		[
    			-15,
    			184
    		],
    		[
    			-96,
    			15
    		]
    	],
    	[
    		[
    			53422,
    			46976
    		],
    		[
    			-39,
    			183
    		]
    	],
    	[
    		[
    			53609,
    			47755
    		],
    		[
    			73,
    			-60
    		],
    		[
    			95,
    			226
    		],
    		[
    			152,
    			-6
    		],
    		[
    			17,
    			-167
    		],
    		[
    			104,
    			-105
    		],
    		[
    			164,
    			370
    		],
    		[
    			161,
    			289
    		],
    		[
    			71,
    			189
    		],
    		[
    			-10,
    			486
    		],
    		[
    			121,
    			574
    		],
    		[
    			127,
    			304
    		],
    		[
    			183,
    			285
    		],
    		[
    			32,
    			189
    		],
    		[
    			7,
    			216
    		],
    		[
    			45,
    			205
    		],
    		[
    			-14,
    			335
    		],
    		[
    			34,
    			524
    		],
    		[
    			55,
    			368
    		],
    		[
    			83,
    			316
    		],
    		[
    			16,
    			357
    		]
    	],
    	[
    		[
    			57603,
    			53672
    		],
    		[
    			169,
    			-488
    		],
    		[
    			124,
    			-71
    		],
    		[
    			75,
    			99
    		],
    		[
    			128,
    			-39
    		],
    		[
    			155,
    			125
    		],
    		[
    			66,
    			-252
    		],
    		[
    			244,
    			-393
    		]
    	],
    	[
    		[
    			53309,
    			47603
    		],
    		[
    			-228,
    			626
    		]
    	],
    	[
    		[
    			53081,
    			48229
    		],
    		[
    			212,
    			326
    		],
    		[
    			-105,
    			391
    		],
    		[
    			95,
    			148
    		],
    		[
    			187,
    			73
    		],
    		[
    			23,
    			261
    		],
    		[
    			148,
    			-283
    		],
    		[
    			245,
    			-25
    		],
    		[
    			85,
    			279
    		],
    		[
    			36,
    			393
    		],
    		[
    			-31,
    			461
    		],
    		[
    			-131,
    			350
    		],
    		[
    			120,
    			684
    		],
    		[
    			-69,
    			117
    		],
    		[
    			-207,
    			-48
    		],
    		[
    			-78,
    			305
    		],
    		[
    			21,
    			258
    		]
    	],
    	[
    		[
    			29063,
    			50490
    		],
    		[
    			-119,
    			140
    		],
    		[
    			-137,
    			195
    		],
    		[
    			-79,
    			-94
    		],
    		[
    			-235,
    			82
    		],
    		[
    			-68,
    			255
    		],
    		[
    			-52,
    			-10
    		],
    		[
    			-278,
    			338
    		]
    	],
    	[
    		[
    			28095,
    			51396
    		],
    		[
    			-37,
    			183
    		],
    		[
    			103,
    			44
    		],
    		[
    			-12,
    			296
    		],
    		[
    			65,
    			214
    		],
    		[
    			138,
    			40
    		],
    		[
    			117,
    			371
    		],
    		[
    			106,
    			310
    		],
    		[
    			-102,
    			141
    		],
    		[
    			52,
    			343
    		],
    		[
    			-62,
    			540
    		],
    		[
    			59,
    			155
    		],
    		[
    			-44,
    			500
    		],
    		[
    			-112,
    			315
    		]
    	],
    	[
    		[
    			28366,
    			54848
    		],
    		[
    			36,
    			287
    		],
    		[
    			89,
    			-43
    		],
    		[
    			52,
    			176
    		],
    		[
    			-64,
    			348
    		],
    		[
    			34,
    			86
    		]
    	],
    	[
    		[
    			28513,
    			55702
    		],
    		[
    			143,
    			-18
    		],
    		[
    			209,
    			412
    		],
    		[
    			114,
    			63
    		],
    		[
    			3,
    			195
    		],
    		[
    			51,
    			500
    		],
    		[
    			159,
    			274
    		],
    		[
    			175,
    			11
    		],
    		[
    			22,
    			123
    		],
    		[
    			218,
    			-49
    		],
    		[
    			218,
    			298
    		],
    		[
    			109,
    			132
    		],
    		[
    			134,
    			285
    		],
    		[
    			98,
    			-36
    		],
    		[
    			73,
    			-156
    		],
    		[
    			-54,
    			-199
    		]
    	],
    	[
    		[
    			30185,
    			57537
    		],
    		[
    			-178,
    			-99
    		],
    		[
    			-71,
    			-295
    		],
    		[
    			-107,
    			-169
    		],
    		[
    			-81,
    			-220
    		],
    		[
    			-34,
    			-422
    		],
    		[
    			-77,
    			-345
    		],
    		[
    			144,
    			-40
    		],
    		[
    			35,
    			-271
    		],
    		[
    			62,
    			-130
    		],
    		[
    			21,
    			-238
    		],
    		[
    			-33,
    			-219
    		],
    		[
    			10,
    			-123
    		],
    		[
    			69,
    			-49
    		],
    		[
    			66,
    			-207
    		],
    		[
    			357,
    			57
    		],
    		[
    			161,
    			-75
    		],
    		[
    			196,
    			-508
    		],
    		[
    			112,
    			63
    		],
    		[
    			200,
    			-32
    		],
    		[
    			158,
    			68
    		],
    		[
    			99,
    			-102
    		],
    		[
    			-50,
    			-318
    		],
    		[
    			-62,
    			-199
    		],
    		[
    			-22,
    			-423
    		],
    		[
    			56,
    			-393
    		],
    		[
    			79,
    			-175
    		],
    		[
    			9,
    			-133
    		],
    		[
    			-140,
    			-294
    		],
    		[
    			100,
    			-130
    		],
    		[
    			74,
    			-207
    		],
    		[
    			85,
    			-589
    		]
    	],
    	[
    		[
    			30585,
    			48040
    		],
    		[
    			-139,
    			314
    		],
    		[
    			-83,
    			14
    		],
    		[
    			179,
    			602
    		],
    		[
    			-213,
    			276
    		],
    		[
    			-166,
    			-51
    		],
    		[
    			-101,
    			103
    		],
    		[
    			-153,
    			-157
    		],
    		[
    			-207,
    			74
    		],
    		[
    			-163,
    			620
    		],
    		[
    			-129,
    			152
    		],
    		[
    			-89,
    			279
    		],
    		[
    			-184,
    			280
    		],
    		[
    			-74,
    			-56
    		]
    	],
    	[
    		[
    			26954,
    			55439
    		],
    		[
    			-151,
    			131
    		],
    		[
    			-56,
    			124
    		],
    		[
    			32,
    			103
    		],
    		[
    			-11,
    			130
    		],
    		[
    			-77,
    			142
    		],
    		[
    			-109,
    			116
    		],
    		[
    			-95,
    			76
    		],
    		[
    			-19,
    			173
    		],
    		[
    			-73,
    			105
    		],
    		[
    			18,
    			-172
    		],
    		[
    			-55,
    			-141
    		],
    		[
    			-64,
    			164
    		],
    		[
    			-89,
    			58
    		],
    		[
    			-38,
    			120
    		],
    		[
    			2,
    			179
    		],
    		[
    			36,
    			187
    		],
    		[
    			-78,
    			83
    		],
    		[
    			64,
    			114
    		]
    	],
    	[
    		[
    			26191,
    			57131
    		],
    		[
    			42,
    			76
    		],
    		[
    			183,
    			-156
    		],
    		[
    			63,
    			77
    		],
    		[
    			89,
    			-50
    		],
    		[
    			46,
    			-121
    		],
    		[
    			82,
    			-40
    		],
    		[
    			66,
    			126
    		]
    	],
    	[
    		[
    			26762,
    			57043
    		],
    		[
    			70,
    			-321
    		],
    		[
    			108,
    			-238
    		],
    		[
    			130,
    			-252
    		]
    	],
    	[
    		[
    			27070,
    			56232
    		],
    		[
    			-107,
    			-53
    		],
    		[
    			1,
    			-238
    		],
    		[
    			58,
    			-88
    		],
    		[
    			-41,
    			-70
    		],
    		[
    			10,
    			-107
    		],
    		[
    			-23,
    			-120
    		],
    		[
    			-14,
    			-117
    		]
    	],
    	[
    		[
    			27147,
    			64280
    		],
    		[
    			240,
    			-42
    		],
    		[
    			219,
    			-7
    		],
    		[
    			261,
    			-201
    		],
    		[
    			110,
    			-216
    		],
    		[
    			260,
    			66
    		],
    		[
    			98,
    			-138
    		],
    		[
    			235,
    			-366
    		],
    		[
    			173,
    			-267
    		],
    		[
    			92,
    			8
    		],
    		[
    			165,
    			-120
    		],
    		[
    			-20,
    			-167
    		],
    		[
    			205,
    			-24
    		],
    		[
    			210,
    			-242
    		],
    		[
    			-33,
    			-138
    		],
    		[
    			-185,
    			-75
    		],
    		[
    			-187,
    			-29
    		],
    		[
    			-191,
    			46
    		],
    		[
    			-398,
    			-57
    		],
    		[
    			186,
    			329
    		],
    		[
    			-113,
    			154
    		],
    		[
    			-179,
    			39
    		],
    		[
    			-96,
    			171
    		],
    		[
    			-66,
    			336
    		],
    		[
    			-157,
    			-23
    		],
    		[
    			-259,
    			159
    		],
    		[
    			-83,
    			124
    		],
    		[
    			-362,
    			91
    		],
    		[
    			-97,
    			115
    		],
    		[
    			104,
    			148
    		],
    		[
    			-273,
    			30
    		],
    		[
    			-199,
    			-307
    		],
    		[
    			-115,
    			-8
    		],
    		[
    			-40,
    			-144
    		],
    		[
    			-138,
    			-65
    		],
    		[
    			-118,
    			56
    		],
    		[
    			146,
    			183
    		],
    		[
    			60,
    			213
    		],
    		[
    			126,
    			131
    		],
    		[
    			142,
    			116
    		],
    		[
    			210,
    			56
    		],
    		[
    			67,
    			65
    		]
    	],
    	[
    		[
    			59092,
    			71341
    		],
    		[
    			19,
    			3
    		],
    		[
    			40,
    			143
    		],
    		[
    			200,
    			-8
    		],
    		[
    			253,
    			176
    		],
    		[
    			-188,
    			-251
    		],
    		[
    			21,
    			-111
    		]
    	],
    	[
    		[
    			59437,
    			71293
    		],
    		[
    			-30,
    			21
    		],
    		[
    			-53,
    			-45
    		],
    		[
    			-42,
    			12
    		],
    		[
    			-14,
    			-22
    		],
    		[
    			-5,
    			59
    		],
    		[
    			-20,
    			37
    		],
    		[
    			-54,
    			6
    		],
    		[
    			-75,
    			-51
    		],
    		[
    			-52,
    			31
    		]
    	],
    	[
    		[
    			59437,
    			71293
    		],
    		[
    			8,
    			-48
    		],
    		[
    			-285,
    			-240
    		],
    		[
    			-136,
    			77
    		],
    		[
    			-64,
    			237
    		],
    		[
    			132,
    			22
    		]
    	],
    	[
    		[
    			53776,
    			79457
    		],
    		[
    			-157,
    			254
    		],
    		[
    			-141,
    			142
    		],
    		[
    			-30,
    			249
    		],
    		[
    			-49,
    			176
    		],
    		[
    			202,
    			129
    		],
    		[
    			103,
    			147
    		],
    		[
    			200,
    			114
    		],
    		[
    			70,
    			113
    		],
    		[
    			73,
    			-68
    		],
    		[
    			124,
    			62
    		]
    	],
    	[
    		[
    			54171,
    			80775
    		],
    		[
    			132,
    			-191
    		],
    		[
    			207,
    			-51
    		],
    		[
    			-17,
    			-163
    		],
    		[
    			151,
    			-122
    		],
    		[
    			41,
    			153
    		],
    		[
    			191,
    			-66
    		],
    		[
    			26,
    			-185
    		],
    		[
    			207,
    			-36
    		],
    		[
    			127,
    			-291
    		]
    	],
    	[
    		[
    			55236,
    			79823
    		],
    		[
    			-82,
    			-1
    		],
    		[
    			-43,
    			-106
    		],
    		[
    			-64,
    			-26
    		],
    		[
    			-18,
    			-134
    		],
    		[
    			-54,
    			-28
    		],
    		[
    			-7,
    			-55
    		],
    		[
    			-95,
    			-61
    		],
    		[
    			-123,
    			10
    		],
    		[
    			-39,
    			-130
    		]
    	],
    	[
    		[
    			52756,
    			83065
    		],
    		[
    			4,
    			-228
    		],
    		[
    			281,
    			-138
    		],
    		[
    			-3,
    			-210
    		],
    		[
    			283,
    			111
    		],
    		[
    			156,
    			162
    		],
    		[
    			313,
    			-233
    		],
    		[
    			132,
    			-189
    		]
    	],
    	[
    		[
    			53922,
    			82340
    		],
    		[
    			64,
    			-300
    		],
    		[
    			-77,
    			-158
    		],
    		[
    			101,
    			-210
    		],
    		[
    			69,
    			-316
    		],
    		[
    			-22,
    			-204
    		],
    		[
    			114,
    			-377
    		]
    	],
    	[
    		[
    			52074,
    			78715
    		],
    		[
    			35,
    			421
    		],
    		[
    			140,
    			404
    		],
    		[
    			-400,
    			109
    		],
    		[
    			-131,
    			155
    		]
    	],
    	[
    		[
    			51718,
    			79804
    		],
    		[
    			16,
    			259
    		],
    		[
    			-56,
    			133
    		]
    	],
    	[
    		[
    			51710,
    			80596
    		],
    		[
    			-47,
    			619
    		],
    		[
    			167,
    			0
    		],
    		[
    			70,
    			222
    		],
    		[
    			69,
    			541
    		],
    		[
    			-51,
    			200
    		]
    	],
    	[
    		[
    			51918,
    			82178
    		],
    		[
    			54,
    			125
    		],
    		[
    			232,
    			32
    		],
    		[
    			52,
    			-130
    		],
    		[
    			188,
    			291
    		],
    		[
    			-63,
    			222
    		],
    		[
    			-13,
    			335
    		]
    	],
    	[
    		[
    			52368,
    			83053
    		],
    		[
    			210,
    			-78
    		],
    		[
    			178,
    			90
    		]
    	],
    	[
    		[
    			61966,
    			58083
    		],
    		[
    			66,
    			-183
    		],
    		[
    			-9,
    			-245
    		],
    		[
    			-158,
    			-142
    		],
    		[
    			119,
    			-161
    		]
    	],
    	[
    		[
    			61984,
    			57352
    		],
    		[
    			-102,
    			-317
    		]
    	],
    	[
    		[
    			61882,
    			57035
    		],
    		[
    			-62,
    			106
    		],
    		[
    			-67,
    			-42
    		],
    		[
    			-155,
    			10
    		],
    		[
    			-4,
    			180
    		],
    		[
    			-22,
    			163
    		],
    		[
    			94,
    			277
    		],
    		[
    			98,
    			261
    		]
    	],
    	[
    		[
    			61764,
    			57990
    		],
    		[
    			119,
    			-51
    		],
    		[
    			83,
    			144
    		]
    	],
    	[
    		[
    			53524,
    			83435
    		],
    		[
    			-166,
    			-478
    		],
    		[
    			-291,
    			333
    		],
    		[
    			-39,
    			246
    		],
    		[
    			408,
    			195
    		],
    		[
    			88,
    			-296
    		]
    	],
    	[
    		[
    			52368,
    			83053
    		],
    		[
    			-113,
    			328
    		],
    		[
    			-8,
    			604
    		],
    		[
    			46,
    			159
    		],
    		[
    			80,
    			177
    		],
    		[
    			244,
    			37
    		],
    		[
    			98,
    			163
    		],
    		[
    			223,
    			167
    		],
    		[
    			-9,
    			-304
    		],
    		[
    			-82,
    			-192
    		],
    		[
    			33,
    			-166
    		],
    		[
    			151,
    			-89
    		],
    		[
    			-68,
    			-223
    		],
    		[
    			-83,
    			64
    		],
    		[
    			-200,
    			-425
    		],
    		[
    			76,
    			-288
    		]
    	],
    	[
    		[
    			30080,
    			62227
    		],
    		[
    			34,
    			101
    		],
    		[
    			217,
    			-3
    		],
    		[
    			165,
    			-152
    		],
    		[
    			73,
    			15
    		],
    		[
    			50,
    			-209
    		],
    		[
    			152,
    			11
    		],
    		[
    			-9,
    			-176
    		],
    		[
    			124,
    			-21
    		],
    		[
    			136,
    			-217
    		],
    		[
    			-103,
    			-240
    		],
    		[
    			-132,
    			128
    		],
    		[
    			-127,
    			-25
    		],
    		[
    			-92,
    			28
    		],
    		[
    			-50,
    			-107
    		],
    		[
    			-106,
    			-37
    		],
    		[
    			-43,
    			144
    		],
    		[
    			-92,
    			-85
    		],
    		[
    			-111,
    			-405
    		],
    		[
    			-71,
    			94
    		],
    		[
    			-14,
    			170
    		]
    	],
    	[
    		[
    			30081,
    			61241
    		],
    		[
    			5,
    			161
    		],
    		[
    			-71,
    			177
    		],
    		[
    			68,
    			99
    		],
    		[
    			21,
    			228
    		],
    		[
    			-24,
    			321
    		]
    	],
    	[
    		[
    			53333,
    			64447
    		],
    		[
    			-952,
    			-1126
    		],
    		[
    			-804,
    			-1161
    		],
    		[
    			-392,
    			-263
    		]
    	],
    	[
    		[
    			51185,
    			61897
    		],
    		[
    			-308,
    			-58
    		],
    		[
    			-3,
    			376
    		],
    		[
    			-129,
    			96
    		],
    		[
    			-173,
    			169
    		],
    		[
    			-66,
    			277
    		],
    		[
    			-937,
    			1289
    		],
    		[
    			-937,
    			1289
    		]
    	],
    	[
    		[
    			48632,
    			65335
    		],
    		[
    			-1045,
    			1431
    		]
    	],
    	[
    		[
    			47587,
    			66766
    		],
    		[
    			6,
    			114
    		],
    		[
    			-1,
    			40
    		]
    	],
    	[
    		[
    			47592,
    			66920
    		],
    		[
    			-2,
    			700
    		],
    		[
    			449,
    			436
    		],
    		[
    			277,
    			90
    		],
    		[
    			227,
    			159
    		],
    		[
    			107,
    			295
    		],
    		[
    			324,
    			234
    		],
    		[
    			12,
    			438
    		],
    		[
    			161,
    			51
    		],
    		[
    			126,
    			219
    		],
    		[
    			363,
    			99
    		],
    		[
    			51,
    			230
    		],
    		[
    			-73,
    			125
    		],
    		[
    			-96,
    			624
    		],
    		[
    			-17,
    			359
    		],
    		[
    			-104,
    			379
    		]
    	],
    	[
    		[
    			49397,
    			71358
    		],
    		[
    			267,
    			323
    		],
    		[
    			300,
    			102
    		],
    		[
    			175,
    			244
    		],
    		[
    			268,
    			180
    		],
    		[
    			471,
    			105
    		],
    		[
    			459,
    			48
    		],
    		[
    			140,
    			-87
    		],
    		[
    			262,
    			232
    		],
    		[
    			297,
    			5
    		],
    		[
    			113,
    			-137
    		],
    		[
    			190,
    			35
    		]
    	],
    	[
    		[
    			52339,
    			72408
    		],
    		[
    			-57,
    			-303
    		],
    		[
    			44,
    			-563
    		],
    		[
    			-65,
    			-487
    		],
    		[
    			-171,
    			-330
    		],
    		[
    			24,
    			-445
    		],
    		[
    			227,
    			-352
    		],
    		[
    			3,
    			-143
    		],
    		[
    			171,
    			-238
    		],
    		[
    			118,
    			-1061
    		]
    	],
    	[
    		[
    			52633,
    			68486
    		],
    		[
    			90,
    			-522
    		],
    		[
    			15,
    			-274
    		],
    		[
    			-49,
    			-482
    		],
    		[
    			21,
    			-270
    		],
    		[
    			-36,
    			-323
    		],
    		[
    			24,
    			-371
    		],
    		[
    			-110,
    			-247
    		],
    		[
    			164,
    			-431
    		],
    		[
    			11,
    			-253
    		],
    		[
    			99,
    			-330
    		],
    		[
    			130,
    			109
    		],
    		[
    			219,
    			-275
    		],
    		[
    			122,
    			-370
    		]
    	],
    	[
    		[
    			27693,
    			48568
    		],
    		[
    			148,
    			442
    		],
    		[
    			-60,
    			258
    		],
    		[
    			-106,
    			-275
    		],
    		[
    			-166,
    			259
    		],
    		[
    			56,
    			167
    		],
    		[
    			-47,
    			536
    		],
    		[
    			97,
    			89
    		],
    		[
    			52,
    			368
    		],
    		[
    			105,
    			381
    		],
    		[
    			-20,
    			241
    		],
    		[
    			153,
    			126
    		],
    		[
    			190,
    			236
    		]
    	],
    	[
    		[
    			29063,
    			50490
    		],
    		[
    			38,
    			-449
    		],
    		[
    			-86,
    			-384
    		],
    		[
    			-303,
    			-619
    		],
    		[
    			-334,
    			-233
    		],
    		[
    			-170,
    			-514
    		],
    		[
    			-53,
    			-398
    		],
    		[
    			-157,
    			-243
    		],
    		[
    			-116,
    			298
    		],
    		[
    			-113,
    			64
    		],
    		[
    			-114,
    			-47
    		],
    		[
    			-8,
    			216
    		],
    		[
    			79,
    			141
    		],
    		[
    			-33,
    			246
    		]
    	],
    	[
    		[
    			59700,
    			68010
    		],
    		[
    			-78,
    			-238
    		],
    		[
    			-60,
    			-446
    		],
    		[
    			-75,
    			-308
    		],
    		[
    			-65,
    			-103
    		],
    		[
    			-93,
    			191
    		],
    		[
    			-125,
    			263
    		],
    		[
    			-198,
    			847
    		],
    		[
    			-29,
    			-53
    		],
    		[
    			115,
    			-624
    		],
    		[
    			171,
    			-594
    		],
    		[
    			210,
    			-920
    		],
    		[
    			102,
    			-321
    		],
    		[
    			90,
    			-334
    		],
    		[
    			249,
    			-654
    		],
    		[
    			-55,
    			-103
    		],
    		[
    			9,
    			-384
    		],
    		[
    			323,
    			-530
    		],
    		[
    			49,
    			-121
    		]
    	],
    	[
    		[
    			60240,
    			63578
    		],
    		[
    			-1102,
    			0
    		],
    		[
    			-1077,
    			0
    		],
    		[
    			-1117,
    			0
    		]
    	],
    	[
    		[
    			56944,
    			63578
    		],
    		[
    			0,
    			2175
    		],
    		[
    			0,
    			2101
    		],
    		[
    			-83,
    			476
    		],
    		[
    			71,
    			365
    		],
    		[
    			-43,
    			253
    		],
    		[
    			101,
    			283
    		]
    	],
    	[
    		[
    			56990,
    			69231
    		],
    		[
    			369,
    			10
    		],
    		[
    			268,
    			-156
    		],
    		[
    			275,
    			-175
    		],
    		[
    			129,
    			-92
    		],
    		[
    			214,
    			188
    		],
    		[
    			114,
    			169
    		],
    		[
    			245,
    			49
    		],
    		[
    			198,
    			-75
    		],
    		[
    			75,
    			-293
    		],
    		[
    			65,
    			193
    		],
    		[
    			222,
    			-140
    		],
    		[
    			217,
    			-33
    		],
    		[
    			137,
    			149
    		]
    	],
    	[
    		[
    			59518,
    			69025
    		],
    		[
    			182,
    			-1015
    		]
    	],
    	[
    		[
    			61764,
    			57990
    		],
    		[
    			-95,
    			191
    		],
    		[
    			-114,
    			346
    		],
    		[
    			-124,
    			190
    		],
    		[
    			-71,
    			204
    		],
    		[
    			-242,
    			237
    		],
    		[
    			-191,
    			7
    		],
    		[
    			-67,
    			124
    		],
    		[
    			-163,
    			-139
    		],
    		[
    			-168,
    			268
    		],
    		[
    			-87,
    			-441
    		],
    		[
    			-323,
    			124
    		]
    	],
    	[
    		[
    			60119,
    			59101
    		],
    		[
    			-30,
    			236
    		],
    		[
    			120,
    			868
    		],
    		[
    			27,
    			393
    		],
    		[
    			88,
    			181
    		],
    		[
    			204,
    			97
    		],
    		[
    			141,
    			337
    		]
    	],
    	[
    		[
    			60669,
    			61213
    		],
    		[
    			161,
    			-684
    		],
    		[
    			77,
    			-542
    		],
    		[
    			152,
    			-288
    		],
    		[
    			379,
    			-558
    		],
    		[
    			154,
    			-336
    		],
    		[
    			151,
    			-341
    		],
    		[
    			87,
    			-203
    		],
    		[
    			136,
    			-178
    		]
    	],
    	[
    		[
    			47490,
    			75324
    		],
    		[
    			14,
    			420
    		],
    		[
    			-114,
    			257
    		],
    		[
    			393,
    			426
    		],
    		[
    			340,
    			-106
    		],
    		[
    			373,
    			3
    		],
    		[
    			296,
    			-101
    		],
    		[
    			230,
    			31
    		],
    		[
    			449,
    			-19
    		]
    	],
    	[
    		[
    			49471,
    			76235
    		],
    		[
    			111,
    			-230
    		],
    		[
    			511,
    			-268
    		],
    		[
    			101,
    			127
    		],
    		[
    			313,
    			-267
    		],
    		[
    			322,
    			77
    		]
    	],
    	[
    		[
    			50829,
    			75674
    		],
    		[
    			15,
    			-344
    		],
    		[
    			-263,
    			-393
    		],
    		[
    			-356,
    			-125
    		],
    		[
    			-25,
    			-199
    		],
    		[
    			-171,
    			-327
    		],
    		[
    			-107,
    			-481
    		],
    		[
    			108,
    			-338
    		],
    		[
    			-160,
    			-263
    		],
    		[
    			-60,
    			-384
    		],
    		[
    			-210,
    			-118
    		],
    		[
    			-197,
    			-454
    		],
    		[
    			-352,
    			-9
    		],
    		[
    			-265,
    			11
    		],
    		[
    			-174,
    			-209
    		],
    		[
    			-106,
    			-223
    		],
    		[
    			-136,
    			49
    		],
    		[
    			-103,
    			199
    		],
    		[
    			-79,
    			340
    		],
    		[
    			-259,
    			92
    		]
    	],
    	[
    		[
    			47929,
    			72498
    		],
    		[
    			-23,
    			195
    		],
    		[
    			103,
    			222
    		],
    		[
    			38,
    			161
    		],
    		[
    			-96,
    			175
    		],
    		[
    			77,
    			388
    		],
    		[
    			-111,
    			355
    		],
    		[
    			120,
    			48
    		],
    		[
    			11,
    			280
    		],
    		[
    			45,
    			86
    		],
    		[
    			3,
    			461
    		],
    		[
    			129,
    			160
    		],
    		[
    			-78,
    			296
    		],
    		[
    			-162,
    			21
    		],
    		[
    			-47,
    			-75
    		],
    		[
    			-164,
    			0
    		],
    		[
    			-70,
    			289
    		],
    		[
    			-113,
    			-86
    		],
    		[
    			-101,
    			-150
    		]
    	],
    	[
    		[
    			56753,
    			84725
    		],
    		[
    			32,
    			349
    		],
    		[
    			-102,
    			-75
    		],
    		[
    			-176,
    			210
    		],
    		[
    			-24,
    			340
    		],
    		[
    			351,
    			164
    		],
    		[
    			350,
    			86
    		],
    		[
    			301,
    			-97
    		],
    		[
    			287,
    			17
    		]
    	],
    	[
    		[
    			57772,
    			85719
    		],
    		[
    			42,
    			-103
    		],
    		[
    			-198,
    			-341
    		],
    		[
    			83,
    			-551
    		],
    		[
    			-120,
    			-187
    		]
    	],
    	[
    		[
    			57579,
    			84537
    		],
    		[
    			-229,
    			1
    		],
    		[
    			-239,
    			219
    		],
    		[
    			-121,
    			73
    		],
    		[
    			-237,
    			-105
    		]
    	],
    	[
    		[
    			61882,
    			57035
    		],
    		[
    			-61,
    			-209
    		],
    		[
    			103,
    			-325
    		],
    		[
    			102,
    			-285
    		],
    		[
    			106,
    			-210
    		],
    		[
    			909,
    			-702
    		],
    		[
    			233,
    			4
    		]
    	],
    	[
    		[
    			63274,
    			55308
    		],
    		[
    			-785,
    			-1773
    		],
    		[
    			-362,
    			-26
    		],
    		[
    			-247,
    			-417
    		],
    		[
    			-178,
    			-11
    		],
    		[
    			-76,
    			-186
    		]
    	],
    	[
    		[
    			61626,
    			52895
    		],
    		[
    			-190,
    			0
    		],
    		[
    			-112,
    			200
    		],
    		[
    			-254,
    			-247
    		],
    		[
    			-82,
    			-247
    		],
    		[
    			-185,
    			47
    		],
    		[
    			-62,
    			68
    		],
    		[
    			-65,
    			-16
    		],
    		[
    			-87,
    			6
    		],
    		[
    			-352,
    			502
    		],
    		[
    			-193,
    			0
    		],
    		[
    			-95,
    			194
    		],
    		[
    			0,
    			332
    		],
    		[
    			-145,
    			99
    		]
    	],
    	[
    		[
    			59804,
    			53833
    		],
    		[
    			-164,
    			643
    		],
    		[
    			-127,
    			137
    		],
    		[
    			-48,
    			236
    		],
    		[
    			-141,
    			288
    		],
    		[
    			-171,
    			42
    		],
    		[
    			95,
    			337
    		],
    		[
    			147,
    			14
    		],
    		[
    			42,
    			181
    		]
    	],
    	[
    		[
    			59437,
    			55711
    		],
    		[
    			-4,
    			531
    		]
    	],
    	[
    		[
    			59433,
    			56242
    		],
    		[
    			82,
    			618
    		],
    		[
    			132,
    			166
    		],
    		[
    			28,
    			241
    		],
    		[
    			119,
    			451
    		],
    		[
    			168,
    			293
    		],
    		[
    			112,
    			582
    		],
    		[
    			45,
    			508
    		]
    	],
    	[
    		[
    			57942,
    			91385
    		],
    		[
    			-41,
    			-414
    		],
    		[
    			425,
    			-394
    		],
    		[
    			-256,
    			-445
    		],
    		[
    			323,
    			-673
    		],
    		[
    			-187,
    			-506
    		],
    		[
    			250,
    			-440
    		],
    		[
    			-113,
    			-385
    		],
    		[
    			411,
    			-405
    		],
    		[
    			-105,
    			-301
    		],
    		[
    			-258,
    			-341
    		],
    		[
    			-594,
    			-755
    		]
    	],
    	[
    		[
    			57797,
    			86326
    		],
    		[
    			-504,
    			-47
    		],
    		[
    			-489,
    			-216
    		],
    		[
    			-452,
    			-125
    		],
    		[
    			-161,
    			323
    		],
    		[
    			-269,
    			193
    		],
    		[
    			62,
    			582
    		],
    		[
    			-135,
    			533
    		],
    		[
    			133,
    			345
    		],
    		[
    			252,
    			371
    		],
    		[
    			635,
    			640
    		],
    		[
    			185,
    			124
    		],
    		[
    			-28,
    			250
    		],
    		[
    			-387,
    			279
    		]
    	],
    	[
    		[
    			56639,
    			89578
    		],
    		[
    			-93,
    			230
    		],
    		[
    			-8,
    			910
    		],
    		[
    			-433,
    			402
    		],
    		[
    			-371,
    			289
    		]
    	],
    	[
    		[
    			55734,
    			91409
    		],
    		[
    			167,
    			156
    		],
    		[
    			309,
    			-312
    		],
    		[
    			362,
    			29
    		],
    		[
    			298,
    			-143
    		],
    		[
    			265,
    			262
    		],
    		[
    			137,
    			433
    		],
    		[
    			431,
    			200
    		],
    		[
    			356,
    			-235
    		],
    		[
    			-117,
    			-414
    		]
    	],
    	[
    		[
    			99547,
    			40335
    		],
    		[
    			96,
    			-171
    		],
    		[
    			-46,
    			-308
    		],
    		[
    			-172,
    			-81
    		],
    		[
    			-153,
    			73
    		],
    		[
    			-27,
    			260
    		],
    		[
    			107,
    			203
    		],
    		[
    			126,
    			-74
    		],
    		[
    			69,
    			98
    		]
    	],
    	[
    		[
    			0,
    			41087
    		],
    		[
    			57,
    			27
    		],
    		[
    			-34,
    			-284
    		],
    		[
    			-23,
    			-32
    		],
    		[
    			99822,
    			-145
    		],
    		[
    			-177,
    			-124
    		],
    		[
    			-36,
    			220
    		],
    		[
    			139,
    			121
    		],
    		[
    			88,
    			33
    		],
    		[
    			-99836,
    			184
    		]
    	],
    	[
    		[
    			33000,
    			19946
    		],
    		[
    			333,
    			354
    		],
    		[
    			236,
    			-148
    		],
    		[
    			167,
    			237
    		],
    		[
    			222,
    			-266
    		],
    		[
    			-83,
    			-207
    		],
    		[
    			-375,
    			-177
    		],
    		[
    			-125,
    			207
    		],
    		[
    			-236,
    			-266
    		],
    		[
    			-139,
    			266
    		]
    	],
    	[
    		[
    			34854,
    			51946
    		],
    		[
    			70,
    			252
    		],
    		[
    			24,
    			269
    		],
    		[
    			48,
    			253
    		],
    		[
    			-107,
    			349
    		]
    	],
    	[
    		[
    			34889,
    			53069
    		],
    		[
    			-22,
    			404
    		],
    		[
    			144,
    			508
    		]
    	],
    	[
    		[
    			35011,
    			53981
    		],
    		[
    			95,
    			-65
    		],
    		[
    			204,
    			-140
    		],
    		[
    			294,
    			-499
    		],
    		[
    			46,
    			-242
    		]
    	],
    	[
    		[
    			52655,
    			75484
    		],
    		[
    			-92,
    			-456
    		],
    		[
    			-126,
    			120
    		],
    		[
    			-64,
    			398
    		],
    		[
    			56,
    			219
    		],
    		[
    			179,
    			226
    		],
    		[
    			47,
    			-507
    		]
    	],
    	[
    		[
    			51576,
    			79843
    		],
    		[
    			62,
    			-52
    		],
    		[
    			80,
    			13
    		]
    	],
    	[
    		[
    			51900,
    			77752
    		],
    		[
    			-11,
    			-167
    		],
    		[
    			82,
    			-222
    		],
    		[
    			-97,
    			-180
    		],
    		[
    			72,
    			-457
    		],
    		[
    			151,
    			-75
    		],
    		[
    			-32,
    			-256
    		]
    	],
    	[
    		[
    			52065,
    			76395
    		],
    		[
    			-252,
    			-334
    		],
    		[
    			-548,
    			160
    		],
    		[
    			-404,
    			-192
    		],
    		[
    			-32,
    			-355
    		]
    	],
    	[
    		[
    			49471,
    			76235
    		],
    		[
    			144,
    			354
    		],
    		[
    			53,
    			1177
    		],
    		[
    			-287,
    			620
    		],
    		[
    			-205,
    			299
    		],
    		[
    			-424,
    			227
    		],
    		[
    			-28,
    			431
    		],
    		[
    			360,
    			129
    		],
    		[
    			466,
    			-152
    		],
    		[
    			-88,
    			669
    		],
    		[
    			263,
    			-254
    		],
    		[
    			646,
    			461
    		],
    		[
    			84,
    			484
    		],
    		[
    			243,
    			119
    		]
    	],
    	[
    		[
    			53081,
    			48229
    		],
    		[
    			-285,
    			596
    		],
    		[
    			-184,
    			488
    		],
    		[
    			-169,
    			610
    		],
    		[
    			9,
    			196
    		],
    		[
    			61,
    			189
    		],
    		[
    			67,
    			430
    		],
    		[
    			56,
    			438
    		]
    	],
    	[
    		[
    			52636,
    			51176
    		],
    		[
    			94,
    			35
    		],
    		[
    			404,
    			-6
    		],
    		[
    			-2,
    			711
    		]
    	],
    	[
    		[
    			48278,
    			82406
    		],
    		[
    			-210,
    			122
    		],
    		[
    			-172,
    			-9
    		],
    		[
    			57,
    			317
    		],
    		[
    			-57,
    			317
    		]
    	],
    	[
    		[
    			47896,
    			83153
    		],
    		[
    			233,
    			24
    		],
    		[
    			298,
    			-365
    		],
    		[
    			-149,
    			-406
    		]
    	],
    	[
    		[
    			49165,
    			85222
    		],
    		[
    			-297,
    			-639
    		],
    		[
    			283,
    			81
    		],
    		[
    			304,
    			-3
    		],
    		[
    			-72,
    			-481
    		],
    		[
    			-250,
    			-530
    		],
    		[
    			287,
    			-38
    		],
    		[
    			22,
    			-62
    		],
    		[
    			248,
    			-697
    		],
    		[
    			190,
    			-95
    		],
    		[
    			171,
    			-673
    		],
    		[
    			79,
    			-233
    		],
    		[
    			337,
    			-113
    		],
    		[
    			-34,
    			-378
    		],
    		[
    			-142,
    			-173
    		],
    		[
    			111,
    			-305
    		],
    		[
    			-250,
    			-310
    		],
    		[
    			-371,
    			6
    		],
    		[
    			-473,
    			-163
    		],
    		[
    			-130,
    			116
    		],
    		[
    			-183,
    			-276
    		],
    		[
    			-257,
    			67
    		],
    		[
    			-195,
    			-226
    		],
    		[
    			-148,
    			118
    		],
    		[
    			407,
    			621
    		],
    		[
    			249,
    			127
    		],
    		[
    			-2,
    			1
    		],
    		[
    			-434,
    			98
    		],
    		[
    			-79,
    			235
    		],
    		[
    			291,
    			183
    		],
    		[
    			-152,
    			319
    		],
    		[
    			52,
    			387
    		],
    		[
    			413,
    			-54
    		],
    		[
    			1,
    			0
    		],
    		[
    			40,
    			343
    		],
    		[
    			-186,
    			364
    		],
    		[
    			-4,
    			8
    		],
    		[
    			-337,
    			104
    		],
    		[
    			-66,
    			160
    		],
    		[
    			101,
    			264
    		],
    		[
    			-92,
    			163
    		],
    		[
    			-149,
    			-279
    		],
    		[
    			-17,
    			569
    		],
    		[
    			-140,
    			301
    		],
    		[
    			101,
    			611
    		],
    		[
    			216,
    			480
    		],
    		[
    			222,
    			-47
    		],
    		[
    			335,
    			49
    		]
    	],
    	[
    		[
    			61542,
    			75120
    		],
    		[
    			42,
    			252
    		],
    		[
    			-70,
    			403
    		],
    		[
    			-160,
    			218
    		],
    		[
    			-154,
    			68
    		],
    		[
    			-102,
    			181
    		]
    	],
    	[
    		[
    			61098,
    			76242
    		],
    		[
    			34,
    			70
    		],
    		[
    			235,
    			-101
    		],
    		[
    			409,
    			-96
    		],
    		[
    			378,
    			-283
    		],
    		[
    			48,
    			-110
    		],
    		[
    			169,
    			93
    		],
    		[
    			259,
    			-124
    		],
    		[
    			85,
    			-242
    		],
    		[
    			175,
    			-137
    		]
    	],
    	[
    		[
    			62106,
    			74858
    		],
    		[
    			-268,
    			290
    		],
    		[
    			-296,
    			-28
    		]
    	],
    	[
    		[
    			50294,
    			54083
    		],
    		[
    			-436,
    			-346
    		],
    		[
    			-154,
    			-203
    		],
    		[
    			-250,
    			-171
    		],
    		[
    			-248,
    			168
    		]
    	],
    	[
    		[
    			50006,
    			57090
    		],
    		[
    			-20,
    			-184
    		],
    		[
    			116,
    			-305
    		],
    		[
    			-1,
    			-429
    		],
    		[
    			27,
    			-466
    		],
    		[
    			69,
    			-215
    		],
    		[
    			-61,
    			-532
    		],
    		[
    			22,
    			-294
    		],
    		[
    			74,
    			-375
    		],
    		[
    			62,
    			-207
    		]
    	],
    	[
    		[
    			47655,
    			55121
    		],
    		[
    			-78,
    			15
    		],
    		[
    			-57,
    			-238
    		],
    		[
    			-78,
    			3
    		],
    		[
    			-55,
    			126
    		],
    		[
    			19,
    			237
    		],
    		[
    			-116,
    			362
    		],
    		[
    			-73,
    			-67
    		],
    		[
    			-59,
    			-13
    		]
    	],
    	[
    		[
    			47158,
    			55546
    		],
    		[
    			-77,
    			-34
    		],
    		[
    			3,
    			217
    		],
    		[
    			-44,
    			155
    		],
    		[
    			9,
    			171
    		],
    		[
    			-60,
    			249
    		],
    		[
    			-78,
    			211
    		],
    		[
    			-222,
    			1
    		],
    		[
    			-65,
    			-112
    		],
    		[
    			-76,
    			-13
    		],
    		[
    			-48,
    			-128
    		],
    		[
    			-32,
    			-163
    		],
    		[
    			-148,
    			-260
    		]
    	],
    	[
    		[
    			46320,
    			55840
    		],
    		[
    			-122,
    			349
    		],
    		[
    			-108,
    			232
    		],
    		[
    			-71,
    			76
    		],
    		[
    			-69,
    			118
    		],
    		[
    			-32,
    			261
    		],
    		[
    			-41,
    			130
    		],
    		[
    			-80,
    			97
    		]
    	],
    	[
    		[
    			45797,
    			57103
    		],
    		[
    			123,
    			288
    		],
    		[
    			84,
    			-11
    		],
    		[
    			73,
    			99
    		],
    		[
    			61,
    			1
    		],
    		[
    			44,
    			78
    		],
    		[
    			-24,
    			196
    		],
    		[
    			31,
    			62
    		],
    		[
    			5,
    			200
    		]
    	],
    	[
    		[
    			46194,
    			58016
    		],
    		[
    			134,
    			-6
    		],
    		[
    			200,
    			-144
    		],
    		[
    			61,
    			13
    		],
    		[
    			21,
    			66
    		],
    		[
    			151,
    			-47
    		],
    		[
    			40,
    			33
    		]
    	],
    	[
    		[
    			46801,
    			57931
    		],
    		[
    			16,
    			-216
    		],
    		[
    			44,
    			1
    		],
    		[
    			73,
    			78
    		],
    		[
    			46,
    			-19
    		],
    		[
    			77,
    			-150
    		],
    		[
    			119,
    			-48
    		],
    		[
    			76,
    			128
    		],
    		[
    			90,
    			79
    		],
    		[
    			67,
    			83
    		],
    		[
    			55,
    			-15
    		],
    		[
    			62,
    			-130
    		],
    		[
    			33,
    			-163
    		],
    		[
    			114,
    			-248
    		],
    		[
    			-57,
    			-152
    		],
    		[
    			-11,
    			-192
    		],
    		[
    			59,
    			58
    		],
    		[
    			35,
    			-69
    		],
    		[
    			-15,
    			-176
    		],
    		[
    			85,
    			-170
    		]
    	],
    	[
    		[
    			45321,
    			58350
    		],
    		[
    			36,
    			262
    		]
    	],
    	[
    		[
    			45357,
    			58612
    		],
    		[
    			302,
    			17
    		],
    		[
    			63,
    			140
    		],
    		[
    			88,
    			9
    		],
    		[
    			110,
    			-145
    		],
    		[
    			86,
    			-3
    		],
    		[
    			92,
    			99
    		],
    		[
    			56,
    			-170
    		],
    		[
    			-120,
    			-133
    		],
    		[
    			-121,
    			11
    		],
    		[
    			-119,
    			124
    		],
    		[
    			-103,
    			-136
    		],
    		[
    			-50,
    			-5
    		],
    		[
    			-67,
    			-83
    		],
    		[
    			-253,
    			13
    		]
    	],
    	[
    		[
    			45797,
    			57103
    		],
    		[
    			-149,
    			247
    		],
    		[
    			-117,
    			39
    		],
    		[
    			-63,
    			166
    		],
    		[
    			1,
    			90
    		],
    		[
    			-84,
    			125
    		],
    		[
    			-18,
    			127
    		]
    	],
    	[
    		[
    			45367,
    			57897
    		],
    		[
    			147,
    			96
    		],
    		[
    			92,
    			-19
    		],
    		[
    			75,
    			67
    		],
    		[
    			513,
    			-25
    		]
    	],
    	[
    		[
    			52636,
    			51176
    		],
    		[
    			-52,
    			90
    		],
    		[
    			96,
    			663
    		]
    	],
    	[
    		[
    			56583,
    			71675
    		],
    		[
    			152,
    			-199
    		],
    		[
    			216,
    			34
    		],
    		[
    			207,
    			-42
    		],
    		[
    			-7,
    			-103
    		],
    		[
    			151,
    			71
    		],
    		[
    			-35,
    			-175
    		],
    		[
    			-400,
    			-50
    		],
    		[
    			3,
    			98
    		],
    		[
    			-339,
    			115
    		],
    		[
    			52,
    			251
    		]
    	],
    	[
    		[
    			57237,
    			74699
    		],
    		[
    			-169,
    			17
    		],
    		[
    			-145,
    			56
    		],
    		[
    			-336,
    			-154
    		],
    		[
    			192,
    			-332
    		],
    		[
    			-141,
    			-96
    		],
    		[
    			-154,
    			-1
    		],
    		[
    			-147,
    			305
    		],
    		[
    			-52,
    			-130
    		],
    		[
    			62,
    			-353
    		],
    		[
    			139,
    			-277
    		],
    		[
    			-105,
    			-129
    		],
    		[
    			155,
    			-273
    		],
    		[
    			137,
    			-171
    		],
    		[
    			4,
    			-334
    		],
    		[
    			-257,
    			157
    		],
    		[
    			82,
    			-302
    		],
    		[
    			-176,
    			-62
    		],
    		[
    			105,
    			-521
    		],
    		[
    			-184,
    			-8
    		],
    		[
    			-228,
    			257
    		],
    		[
    			-104,
    			473
    		],
    		[
    			-49,
    			393
    		],
    		[
    			-108,
    			272
    		],
    		[
    			-143,
    			337
    		],
    		[
    			-18,
    			168
    		]
    	],
    	[
    		[
    			55838,
    			74710
    		],
    		[
    			182,
    			53
    		],
    		[
    			106,
    			129
    		],
    		[
    			150,
    			-12
    		],
    		[
    			46,
    			103
    		],
    		[
    			53,
    			20
    		]
    	],
    	[
    		[
    			57254,
    			75292
    		],
    		[
    			135,
    			-157
    		],
    		[
    			-86,
    			-369
    		],
    		[
    			-66,
    			-67
    		]
    	],
    	[
    		[
    			37010,
    			99398
    		],
    		[
    			932,
    			353
    		],
    		[
    			975,
    			-27
    		],
    		[
    			354,
    			218
    		],
    		[
    			982,
    			57
    		],
    		[
    			2219,
    			-74
    		],
    		[
    			1737,
    			-469
    		],
    		[
    			-513,
    			-227
    		],
    		[
    			-1062,
    			-26
    		],
    		[
    			-1496,
    			-58
    		],
    		[
    			140,
    			-105
    		],
    		[
    			984,
    			65
    		],
    		[
    			836,
    			-204
    		],
    		[
    			540,
    			181
    		],
    		[
    			231,
    			-212
    		],
    		[
    			-305,
    			-344
    		],
    		[
    			707,
    			220
    		],
    		[
    			1348,
    			229
    		],
    		[
    			833,
    			-114
    		],
    		[
    			156,
    			-253
    		],
    		[
    			-1132,
    			-420
    		],
    		[
    			-157,
    			-136
    		],
    		[
    			-888,
    			-102
    		],
    		[
    			643,
    			-28
    		],
    		[
    			-324,
    			-431
    		],
    		[
    			-224,
    			-383
    		],
    		[
    			9,
    			-658
    		],
    		[
    			333,
    			-386
    		],
    		[
    			-434,
    			-24
    		],
    		[
    			-457,
    			-187
    		],
    		[
    			513,
    			-313
    		],
    		[
    			65,
    			-502
    		],
    		[
    			-297,
    			-55
    		],
    		[
    			360,
    			-508
    		],
    		[
    			-617,
    			-42
    		],
    		[
    			322,
    			-241
    		],
    		[
    			-91,
    			-208
    		],
    		[
    			-391,
    			-91
    		],
    		[
    			-388,
    			-2
    		],
    		[
    			348,
    			-400
    		],
    		[
    			4,
    			-263
    		],
    		[
    			-549,
    			244
    		],
    		[
    			-143,
    			-158
    		],
    		[
    			375,
    			-148
    		],
    		[
    			364,
    			-361
    		],
    		[
    			105,
    			-476
    		],
    		[
    			-495,
    			-114
    		],
    		[
    			-214,
    			228
    		],
    		[
    			-344,
    			340
    		],
    		[
    			95,
    			-401
    		],
    		[
    			-322,
    			-311
    		],
    		[
    			732,
    			-25
    		],
    		[
    			383,
    			-32
    		],
    		[
    			-745,
    			-515
    		],
    		[
    			-755,
    			-466
    		],
    		[
    			-813,
    			-204
    		],
    		[
    			-306,
    			-2
    		],
    		[
    			-288,
    			-228
    		],
    		[
    			-386,
    			-624
    		],
    		[
    			-597,
    			-414
    		],
    		[
    			-192,
    			-24
    		],
    		[
    			-370,
    			-145
    		],
    		[
    			-399,
    			-138
    		],
    		[
    			-238,
    			-365
    		],
    		[
    			-4,
    			-415
    		],
    		[
    			-141,
    			-388
    		],
    		[
    			-453,
    			-472
    		],
    		[
    			112,
    			-462
    		],
    		[
    			-125,
    			-488
    		],
    		[
    			-142,
    			-577
    		],
    		[
    			-391,
    			-36
    		],
    		[
    			-410,
    			482
    		],
    		[
    			-556,
    			3
    		],
    		[
    			-269,
    			324
    		],
    		[
    			-186,
    			577
    		],
    		[
    			-481,
    			735
    		],
    		[
    			-141,
    			385
    		],
    		[
    			-38,
    			530
    		],
    		[
    			-384,
    			546
    		],
    		[
    			100,
    			435
    		],
    		[
    			-186,
    			208
    		],
    		[
    			275,
    			691
    		],
    		[
    			418,
    			220
    		],
    		[
    			110,
    			247
    		],
    		[
    			58,
    			461
    		],
    		[
    			-318,
    			-209
    		],
    		[
    			-151,
    			-88
    		],
    		[
    			-249,
    			-84
    		],
    		[
    			-341,
    			193
    		],
    		[
    			-19,
    			401
    		],
    		[
    			109,
    			314
    		],
    		[
    			258,
    			9
    		],
    		[
    			567,
    			-157
    		],
    		[
    			-478,
    			375
    		],
    		[
    			-249,
    			202
    		],
    		[
    			-276,
    			-83
    		],
    		[
    			-232,
    			147
    		],
    		[
    			310,
    			550
    		],
    		[
    			-169,
    			220
    		],
    		[
    			-220,
    			409
    		],
    		[
    			-335,
    			626
    		],
    		[
    			-353,
    			230
    		],
    		[
    			3,
    			247
    		],
    		[
    			-745,
    			346
    		],
    		[
    			-590,
    			43
    		],
    		[
    			-743,
    			-24
    		],
    		[
    			-677,
    			-44
    		],
    		[
    			-323,
    			188
    		],
    		[
    			-482,
    			372
    		],
    		[
    			729,
    			186
    		],
    		[
    			559,
    			31
    		],
    		[
    			-1188,
    			154
    		],
    		[
    			-627,
    			241
    		],
    		[
    			39,
    			229
    		],
    		[
    			1051,
    			285
    		],
    		[
    			1018,
    			284
    		],
    		[
    			107,
    			214
    		],
    		[
    			-750,
    			213
    		],
    		[
    			243,
    			235
    		],
    		[
    			961,
    			413
    		],
    		[
    			404,
    			63
    		],
    		[
    			-115,
    			265
    		],
    		[
    			658,
    			156
    		],
    		[
    			854,
    			93
    		],
    		[
    			853,
    			5
    		],
    		[
    			303,
    			-184
    		],
    		[
    			737,
    			325
    		],
    		[
    			663,
    			-221
    		],
    		[
    			390,
    			-46
    		],
    		[
    			577,
    			-192
    		],
    		[
    			-660,
    			318
    		],
    		[
    			38,
    			253
    		]
    	],
    	[
    		[
    			24973,
    			58695
    		],
    		[
    			-142,
    			103
    		],
    		[
    			-174,
    			11
    		],
    		[
    			-127,
    			117
    		],
    		[
    			-149,
    			244
    		]
    	],
    	[
    		[
    			24381,
    			59170
    		],
    		[
    			7,
    			172
    		],
    		[
    			32,
    			138
    		],
    		[
    			-39,
    			111
    		],
    		[
    			133,
    			481
    		],
    		[
    			357,
    			2
    		],
    		[
    			7,
    			201
    		],
    		[
    			-45,
    			36
    		],
    		[
    			-31,
    			128
    		],
    		[
    			-103,
    			136
    		],
    		[
    			-103,
    			198
    		],
    		[
    			125,
    			1
    		],
    		[
    			1,
    			333
    		],
    		[
    			259,
    			1
    		],
    		[
    			257,
    			-7
    		]
    	],
    	[
    		[
    			25297,
    			59966
    		],
    		[
    			90,
    			-107
    		],
    		[
    			24,
    			88
    		],
    		[
    			82,
    			-75
    		]
    	],
    	[
    		[
    			25493,
    			59872
    		],
    		[
    			-127,
    			-225
    		],
    		[
    			-131,
    			-166
    		],
    		[
    			-20,
    			-113
    		],
    		[
    			22,
    			-116
    		],
    		[
    			-58,
    			-150
    		]
    	],
    	[
    		[
    			25179,
    			59102
    		],
    		[
    			-65,
    			-37
    		],
    		[
    			15,
    			-69
    		],
    		[
    			-52,
    			-66
    		],
    		[
    			-95,
    			-149
    		],
    		[
    			-9,
    			-86
    		]
    	],
    	[
    		[
    			33400,
    			55523
    		],
    		[
    			183,
    			-217
    		],
    		[
    			171,
    			-385
    		],
    		[
    			8,
    			-304
    		],
    		[
    			105,
    			-14
    		],
    		[
    			149,
    			-289
    		],
    		[
    			109,
    			-205
    		]
    	],
    	[
    		[
    			34125,
    			54109
    		],
    		[
    			-44,
    			-532
    		],
    		[
    			-169,
    			-154
    		],
    		[
    			15,
    			-139
    		],
    		[
    			-51,
    			-305
    		],
    		[
    			123,
    			-429
    		],
    		[
    			89,
    			-1
    		],
    		[
    			37,
    			-333
    		],
    		[
    			169,
    			-514
    		]
    	],
    	[
    		[
    			33129,
    			53652
    		],
    		[
    			-188,
    			448
    		],
    		[
    			75,
    			163
    		],
    		[
    			-5,
    			273
    		],
    		[
    			171,
    			95
    		],
    		[
    			69,
    			110
    		],
    		[
    			-95,
    			220
    		],
    		[
    			24,
    			215
    		],
    		[
    			220,
    			347
    		]
    	],
    	[
    		[
    			25745,
    			58251
    		],
    		[
    			-48,
    			185
    		],
    		[
    			-84,
    			51
    		]
    	],
    	[
    		[
    			25613,
    			58487
    		],
    		[
    			19,
    			237
    		],
    		[
    			-38,
    			64
    		],
    		[
    			-57,
    			42
    		],
    		[
    			-122,
    			-70
    		],
    		[
    			-10,
    			79
    		],
    		[
    			-84,
    			95
    		],
    		[
    			-60,
    			118
    		],
    		[
    			-82,
    			50
    		]
    	],
    	[
    		[
    			25493,
    			59872
    		],
    		[
    			29,
    			-23
    		],
    		[
    			61,
    			104
    		],
    		[
    			79,
    			8
    		],
    		[
    			26,
    			-48
    		],
    		[
    			43,
    			29
    		],
    		[
    			129,
    			-53
    		],
    		[
    			128,
    			15
    		],
    		[
    			90,
    			66
    		],
    		[
    			32,
    			66
    		],
    		[
    			89,
    			-31
    		],
    		[
    			66,
    			-40
    		],
    		[
    			73,
    			14
    		],
    		[
    			55,
    			51
    		],
    		[
    			127,
    			-82
    		],
    		[
    			44,
    			-13
    		],
    		[
    			85,
    			-110
    		],
    		[
    			80,
    			-132
    		],
    		[
    			101,
    			-91
    		],
    		[
    			73,
    			-162
    		]
    	],
    	[
    		[
    			26903,
    			59440
    		],
    		[
    			-95,
    			12
    		],
    		[
    			-38,
    			-81
    		],
    		[
    			-97,
    			-77
    		],
    		[
    			-70,
    			0
    		],
    		[
    			-61,
    			-76
    		],
    		[
    			-56,
    			27
    		],
    		[
    			-47,
    			90
    		],
    		[
    			-29,
    			-17
    		],
    		[
    			-36,
    			-141
    		],
    		[
    			-27,
    			5
    		],
    		[
    			-4,
    			-121
    		],
    		[
    			-97,
    			-163
    		],
    		[
    			-51,
    			-70
    		],
    		[
    			-29,
    			-74
    		],
    		[
    			-82,
    			120
    		],
    		[
    			-60,
    			-158
    		],
    		[
    			-58,
    			4
    		],
    		[
    			-65,
    			-14
    		],
    		[
    			6,
    			-290
    		],
    		[
    			-41,
    			-5
    		],
    		[
    			-35,
    			-135
    		],
    		[
    			-86,
    			-25
    		]
    	],
    	[
    		[
    			55230,
    			77704
    		],
    		[
    			67,
    			-229
    		],
    		[
    			89,
    			-169
    		],
    		[
    			-107,
    			-222
    		]
    	],
    	[
    		[
    			55155,
    			75778
    		],
    		[
    			-31,
    			-100
    		]
    	],
    	[
    		[
    			55124,
    			75678
    		],
    		[
    			-261,
    			218
    		],
    		[
    			-161,
    			213
    		],
    		[
    			-254,
    			176
    		],
    		[
    			-233,
    			434
    		],
    		[
    			56,
    			45
    		],
    		[
    			-127,
    			248
    		],
    		[
    			-5,
    			200
    		],
    		[
    			-179,
    			93
    		],
    		[
    			-85,
    			-255
    		],
    		[
    			-82,
    			198
    		],
    		[
    			6,
    			205
    		],
    		[
    			10,
    			9
    		]
    	],
    	[
    		[
    			53809,
    			77462
    		],
    		[
    			194,
    			-20
    		],
    		[
    			51,
    			100
    		],
    		[
    			94,
    			-97
    		],
    		[
    			109,
    			-11
    		],
    		[
    			-1,
    			165
    		],
    		[
    			97,
    			60
    		],
    		[
    			27,
    			239
    		],
    		[
    			221,
    			157
    		]
    	],
    	[
    		[
    			54601,
    			78055
    		],
    		[
    			88,
    			-73
    		],
    		[
    			208,
    			-253
    		],
    		[
    			229,
    			-114
    		],
    		[
    			104,
    			89
    		]
    	],
    	[
    		[
    			30081,
    			61241
    		],
    		[
    			-185,
    			100
    		],
    		[
    			-131,
    			-41
    		],
    		[
    			-169,
    			43
    		],
    		[
    			-130,
    			-110
    		],
    		[
    			-149,
    			184
    		],
    		[
    			24,
    			190
    		],
    		[
    			256,
    			-82
    		],
    		[
    			210,
    			-47
    		],
    		[
    			100,
    			131
    		],
    		[
    			-127,
    			256
    		],
    		[
    			2,
    			226
    		],
    		[
    			-175,
    			92
    		],
    		[
    			62,
    			163
    		],
    		[
    			170,
    			-26
    		],
    		[
    			241,
    			-93
    		]
    	],
    	[
    		[
    			54716,
    			79012
    		],
    		[
    			141,
    			-151
    		],
    		[
    			103,
    			-65
    		],
    		[
    			233,
    			73
    		],
    		[
    			22,
    			118
    		],
    		[
    			111,
    			18
    		],
    		[
    			135,
    			92
    		],
    		[
    			30,
    			-38
    		],
    		[
    			130,
    			74
    		],
    		[
    			66,
    			139
    		],
    		[
    			91,
    			36
    		],
    		[
    			297,
    			-180
    		],
    		[
    			59,
    			61
    		]
    	],
    	[
    		[
    			56134,
    			79189
    		],
    		[
    			155,
    			-161
    		],
    		[
    			19,
    			-159
    		]
    	],
    	[
    		[
    			56308,
    			78869
    		],
    		[
    			-170,
    			-123
    		],
    		[
    			-131,
    			-401
    		],
    		[
    			-168,
    			-401
    		],
    		[
    			-223,
    			-111
    		]
    	],
    	[
    		[
    			55616,
    			77833
    		],
    		[
    			-173,
    			26
    		],
    		[
    			-213,
    			-155
    		]
    	],
    	[
    		[
    			54601,
    			78055
    		],
    		[
    			-54,
    			200
    		],
    		[
    			-47,
    			6
    		]
    	],
    	[
    		[
    			83531,
    			44530
    		],
    		[
    			-117,
    			-11
    		],
    		[
    			-368,
    			414
    		],
    		[
    			259,
    			116
    		],
    		[
    			146,
    			-180
    		],
    		[
    			97,
    			-180
    		],
    		[
    			-17,
    			-159
    		]
    	],
    	[
    		[
    			84713,
    			45326
    		],
    		[
    			28,
    			-117
    		],
    		[
    			5,
    			-179
    		]
    	],
    	[
    		[
    			84746,
    			45030
    		],
    		[
    			-181,
    			-441
    		],
    		[
    			-238,
    			-130
    		],
    		[
    			-33,
    			71
    		],
    		[
    			25,
    			201
    		],
    		[
    			119,
    			360
    		],
    		[
    			275,
    			235
    		]
    	],
    	[
    		[
    			82749,
    			45797
    		],
    		[
    			100,
    			-158
    		],
    		[
    			172,
    			48
    		],
    		[
    			69,
    			-251
    		],
    		[
    			-321,
    			-119
    		],
    		[
    			-193,
    			-79
    		],
    		[
    			-149,
    			5
    		],
    		[
    			95,
    			340
    		],
    		[
    			153,
    			5
    		],
    		[
    			74,
    			209
    		]
    	],
    	[
    		[
    			84139,
    			45797
    		],
    		[
    			-41,
    			-328
    		],
    		[
    			-417,
    			-168
    		],
    		[
    			-370,
    			73
    		],
    		[
    			0,
    			216
    		],
    		[
    			220,
    			123
    		],
    		[
    			174,
    			-177
    		],
    		[
    			185,
    			45
    		],
    		[
    			249,
    			216
    		]
    	],
    	[
    		[
    			80172,
    			46575
    		],
    		[
    			533,
    			-59
    		],
    		[
    			61,
    			244
    		],
    		[
    			515,
    			-284
    		],
    		[
    			101,
    			-383
    		],
    		[
    			417,
    			-108
    		],
    		[
    			341,
    			-351
    		],
    		[
    			-317,
    			-225
    		],
    		[
    			-306,
    			238
    		],
    		[
    			-251,
    			-16
    		],
    		[
    			-288,
    			44
    		],
    		[
    			-260,
    			106
    		],
    		[
    			-322,
    			225
    		],
    		[
    			-204,
    			59
    		],
    		[
    			-116,
    			-74
    		],
    		[
    			-506,
    			243
    		],
    		[
    			-48,
    			254
    		],
    		[
    			-255,
    			44
    		],
    		[
    			191,
    			564
    		],
    		[
    			337,
    			-35
    		],
    		[
    			224,
    			-231
    		],
    		[
    			115,
    			-45
    		],
    		[
    			38,
    			-210
    		]
    	],
    	[
    		[
    			87423,
    			46908
    		],
    		[
    			-143,
    			-402
    		],
    		[
    			-27,
    			445
    		],
    		[
    			49,
    			212
    		],
    		[
    			58,
    			200
    		],
    		[
    			63,
    			-173
    		],
    		[
    			0,
    			-282
    		]
    	],
    	[
    		[
    			85346,
    			48536
    		],
    		[
    			-104,
    			-196
    		],
    		[
    			-192,
    			108
    		],
    		[
    			-54,
    			254
    		],
    		[
    			281,
    			29
    		],
    		[
    			69,
    			-195
    		]
    	],
    	[
    		[
    			86241,
    			48752
    		],
    		[
    			101,
    			-452
    		],
    		[
    			-234,
    			244
    		],
    		[
    			-232,
    			49
    		],
    		[
    			-157,
    			-39
    		],
    		[
    			-192,
    			21
    		],
    		[
    			65,
    			325
    		],
    		[
    			344,
    			24
    		],
    		[
    			305,
    			-172
    		]
    	],
    	[
    		[
    			89166,
    			49043
    		],
    		[
    			5,
    			-1925
    		],
    		[
    			4,
    			-1925
    		]
    	],
    	[
    		[
    			89175,
    			45193
    		],
    		[
    			-247,
    			485
    		],
    		[
    			-282,
    			118
    		],
    		[
    			-69,
    			-168
    		],
    		[
    			-352,
    			-18
    		],
    		[
    			118,
    			481
    		],
    		[
    			175,
    			164
    		],
    		[
    			-72,
    			642
    		],
    		[
    			-134,
    			496
    		],
    		[
    			-538,
    			500
    		],
    		[
    			-229,
    			50
    		],
    		[
    			-417,
    			546
    		],
    		[
    			-82,
    			-287
    		],
    		[
    			-107,
    			-52
    		],
    		[
    			-63,
    			216
    		],
    		[
    			-1,
    			257
    		],
    		[
    			-212,
    			290
    		],
    		[
    			299,
    			213
    		],
    		[
    			198,
    			-11
    		],
    		[
    			-23,
    			156
    		],
    		[
    			-407,
    			1
    		],
    		[
    			-110,
    			352
    		],
    		[
    			-248,
    			109
    		],
    		[
    			-117,
    			293
    		],
    		[
    			374,
    			143
    		],
    		[
    			142,
    			192
    		],
    		[
    			446,
    			-242
    		],
    		[
    			44,
    			-220
    		],
    		[
    			78,
    			-955
    		],
    		[
    			287,
    			-354
    		],
    		[
    			232,
    			627
    		],
    		[
    			319,
    			356
    		],
    		[
    			247,
    			1
    		],
    		[
    			238,
    			-206
    		],
    		[
    			206,
    			-212
    		],
    		[
    			298,
    			-113
    		]
    	],
    	[
    		[
    			84788,
    			51419
    		],
    		[
    			-223,
    			-587
    		],
    		[
    			-209,
    			-113
    		],
    		[
    			-267,
    			115
    		],
    		[
    			-463,
    			-29
    		],
    		[
    			-243,
    			-85
    		],
    		[
    			-39,
    			-447
    		],
    		[
    			248,
    			-526
    		],
    		[
    			150,
    			268
    		],
    		[
    			518,
    			201
    		],
    		[
    			-22,
    			-272
    		],
    		[
    			-121,
    			86
    		],
    		[
    			-121,
    			-347
    		],
    		[
    			-245,
    			-229
    		],
    		[
    			263,
    			-757
    		],
    		[
    			-50,
    			-203
    		],
    		[
    			249,
    			-682
    		],
    		[
    			-2,
    			-388
    		],
    		[
    			-148,
    			-173
    		],
    		[
    			-109,
    			207
    		],
    		[
    			134,
    			484
    		],
    		[
    			-273,
    			-229
    		],
    		[
    			-69,
    			164
    		],
    		[
    			36,
    			228
    		],
    		[
    			-200,
    			346
    		],
    		[
    			21,
    			576
    		],
    		[
    			-186,
    			-179
    		],
    		[
    			24,
    			-689
    		],
    		[
    			11,
    			-846
    		],
    		[
    			-176,
    			-85
    		],
    		[
    			-119,
    			173
    		],
    		[
    			79,
    			544
    		],
    		[
    			-43,
    			570
    		],
    		[
    			-117,
    			4
    		],
    		[
    			-86,
    			405
    		],
    		[
    			115,
    			387
    		],
    		[
    			40,
    			469
    		],
    		[
    			139,
    			891
    		],
    		[
    			58,
    			243
    		],
    		[
    			237,
    			439
    		],
    		[
    			217,
    			-174
    		],
    		[
    			350,
    			-82
    		],
    		[
    			319,
    			25
    		],
    		[
    			275,
    			429
    		],
    		[
    			48,
    			-132
    		]
    	],
    	[
    		[
    			85746,
    			51249
    		],
    		[
    			-15,
    			-517
    		],
    		[
    			-143,
    			58
    		],
    		[
    			-42,
    			-359
    		],
    		[
    			114,
    			-312
    		],
    		[
    			-78,
    			-71
    		],
    		[
    			-112,
    			374
    		],
    		[
    			-82,
    			755
    		],
    		[
    			56,
    			472
    		],
    		[
    			92,
    			215
    		],
    		[
    			20,
    			-322
    		],
    		[
    			164,
    			-52
    		],
    		[
    			26,
    			-241
    		]
    	],
    	[
    		[
    			80461,
    			51765
    		],
    		[
    			47,
    			-395
    		],
    		[
    			190,
    			-334
    		],
    		[
    			179,
    			121
    		],
    		[
    			177,
    			-43
    		],
    		[
    			162,
    			299
    		],
    		[
    			133,
    			52
    		],
    		[
    			263,
    			-166
    		],
    		[
    			226,
    			126
    		],
    		[
    			143,
    			822
    		],
    		[
    			107,
    			205
    		],
    		[
    			96,
    			672
    		],
    		[
    			319,
    			0
    		],
    		[
    			241,
    			-100
    		]
    	],
    	[
    		[
    			82744,
    			53024
    		],
    		[
    			-158,
    			-533
    		],
    		[
    			204,
    			-560
    		],
    		[
    			-48,
    			-272
    		],
    		[
    			312,
    			-546
    		],
    		[
    			-329,
    			-70
    		],
    		[
    			-93,
    			-403
    		],
    		[
    			12,
    			-535
    		],
    		[
    			-267,
    			-404
    		],
    		[
    			-7,
    			-589
    		],
    		[
    			-107,
    			-903
    		],
    		[
    			-41,
    			210
    		],
    		[
    			-316,
    			-266
    		],
    		[
    			-110,
    			361
    		],
    		[
    			-198,
    			34
    		],
    		[
    			-139,
    			189
    		],
    		[
    			-330,
    			-212
    		],
    		[
    			-101,
    			285
    		],
    		[
    			-182,
    			-32
    		],
    		[
    			-229,
    			68
    		],
    		[
    			-43,
    			793
    		],
    		[
    			-138,
    			164
    		],
    		[
    			-134,
    			505
    		],
    		[
    			-38,
    			517
    		],
    		[
    			32,
    			548
    		],
    		[
    			165,
    			392
    		]
    	],
    	[
    		[
    			79393,
    			47122
    		],
    		[
    			-308,
    			-12
    		],
    		[
    			-234,
    			494
    		],
    		[
    			-356,
    			482
    		],
    		[
    			-119,
    			358
    		],
    		[
    			-210,
    			481
    		],
    		[
    			-138,
    			443
    		],
    		[
    			-212,
    			827
    		],
    		[
    			-244,
    			493
    		],
    		[
    			-81,
    			508
    		],
    		[
    			-103,
    			461
    		],
    		[
    			-250,
    			372
    		],
    		[
    			-145,
    			506
    		],
    		[
    			-209,
    			330
    		],
    		[
    			-290,
    			652
    		],
    		[
    			-24,
    			300
    		],
    		[
    			178,
    			-24
    		],
    		[
    			430,
    			-114
    		],
    		[
    			246,
    			-577
    		],
    		[
    			215,
    			-401
    		],
    		[
    			153,
    			-246
    		],
    		[
    			263,
    			-635
    		],
    		[
    			283,
    			-9
    		],
    		[
    			233,
    			-405
    		],
    		[
    			161,
    			-495
    		],
    		[
    			211,
    			-270
    		],
    		[
    			-111,
    			-482
    		],
    		[
    			159,
    			-205
    		],
    		[
    			100,
    			-15
    		],
    		[
    			47,
    			-412
    		],
    		[
    			97,
    			-330
    		],
    		[
    			204,
    			-52
    		],
    		[
    			135,
    			-374
    		],
    		[
    			-70,
    			-735
    		],
    		[
    			-11,
    			-914
    		]
    	],
    	[
    		[
    			72530,
    			68413
    		],
    		[
    			-176,
    			-268
    		],
    		[
    			-108,
    			-553
    		],
    		[
    			269,
    			-224
    		],
    		[
    			262,
    			-289
    		],
    		[
    			362,
    			-332
    		],
    		[
    			381,
    			-76
    		],
    		[
    			160,
    			-301
    		],
    		[
    			215,
    			-56
    		],
    		[
    			334,
    			-138
    		],
    		[
    			231,
    			10
    		],
    		[
    			32,
    			234
    		],
    		[
    			-36,
    			375
    		],
    		[
    			21,
    			255
    		]
    	],
    	[
    		[
    			77035,
    			67277
    		],
    		[
    			20,
    			-224
    		],
    		[
    			-97,
    			-108
    		],
    		[
    			23,
    			-364
    		],
    		[
    			-199,
    			107
    		],
    		[
    			-359,
    			-408
    		],
    		[
    			8,
    			-338
    		],
    		[
    			-153,
    			-496
    		],
    		[
    			-14,
    			-288
    		],
    		[
    			-124,
    			-487
    		],
    		[
    			-217,
    			135
    		],
    		[
    			-11,
    			-612
    		],
    		[
    			-63,
    			-201
    		],
    		[
    			30,
    			-251
    		],
    		[
    			-137,
    			-140
    		]
    	],
    	[
    		[
    			74730,
    			63611
    		],
    		[
    			-39,
    			-216
    		],
    		[
    			-189,
    			7
    		],
    		[
    			-343,
    			-122
    		],
    		[
    			16,
    			-445
    		],
    		[
    			-148,
    			-349
    		],
    		[
    			-400,
    			-398
    		],
    		[
    			-311,
    			-695
    		],
    		[
    			-209,
    			-373
    		],
    		[
    			-276,
    			-387
    		],
    		[
    			-1,
    			-271
    		],
    		[
    			-138,
    			-146
    		],
    		[
    			-251,
    			-212
    		],
    		[
    			-129,
    			-31
    		],
    		[
    			-84,
    			-450
    		],
    		[
    			58,
    			-769
    		],
    		[
    			15,
    			-490
    		],
    		[
    			-118,
    			-561
    		],
    		[
    			-1,
    			-1004
    		],
    		[
    			-144,
    			-29
    		],
    		[
    			-126,
    			-450
    		],
    		[
    			84,
    			-195
    		],
    		[
    			-253,
    			-168
    		],
    		[
    			-93,
    			-401
    		],
    		[
    			-112,
    			-170
    		],
    		[
    			-263,
    			552
    		],
    		[
    			-128,
    			827
    		],
    		[
    			-107,
    			596
    		],
    		[
    			-97,
    			279
    		],
    		[
    			-148,
    			568
    		],
    		[
    			-69,
    			739
    		],
    		[
    			-48,
    			369
    		],
    		[
    			-253,
    			811
    		],
    		[
    			-115,
    			1145
    		],
    		[
    			-83,
    			756
    		],
    		[
    			1,
    			716
    		],
    		[
    			-54,
    			553
    		],
    		[
    			-404,
    			-353
    		],
    		[
    			-196,
    			70
    		],
    		[
    			-362,
    			716
    		],
    		[
    			133,
    			214
    		],
    		[
    			-82,
    			232
    		],
    		[
    			-326,
    			501
    		]
    	],
    	[
    		[
    			68937,
    			64577
    		],
    		[
    			185,
    			395
    		],
    		[
    			612,
    			-2
    		],
    		[
    			-56,
    			507
    		],
    		[
    			-156,
    			300
    		],
    		[
    			-31,
    			455
    		],
    		[
    			-182,
    			265
    		],
    		[
    			306,
    			619
    		],
    		[
    			323,
    			-45
    		],
    		[
    			290,
    			620
    		],
    		[
    			174,
    			599
    		],
    		[
    			270,
    			593
    		],
    		[
    			-4,
    			421
    		],
    		[
    			236,
    			342
    		],
    		[
    			-224,
    			292
    		],
    		[
    			-96,
    			400
    		],
    		[
    			-99,
    			517
    		],
    		[
    			137,
    			255
    		],
    		[
    			421,
    			-144
    		],
    		[
    			310,
    			88
    		],
    		[
    			268,
    			496
    		]
    	],
    	[
    		[
    			48278,
    			82406
    		],
    		[
    			46,
    			-422
    		],
    		[
    			-210,
    			-528
    		],
    		[
    			-493,
    			-349
    		],
    		[
    			-393,
    			89
    		],
    		[
    			225,
    			617
    		],
    		[
    			-145,
    			601
    		],
    		[
    			378,
    			463
    		],
    		[
    			210,
    			276
    		]
    	],
    	[
    		[
    			64978,
    			72558
    		],
    		[
    			244,
    			114
    		],
    		[
    			197,
    			338
    		],
    		[
    			186,
    			-17
    		],
    		[
    			122,
    			110
    		],
    		[
    			197,
    			-55
    		],
    		[
    			308,
    			-299
    		],
    		[
    			221,
    			-65
    		],
    		[
    			318,
    			-523
    		],
    		[
    			207,
    			-21
    		],
    		[
    			24,
    			-498
    		]
    	],
    	[
    		[
    			66909,
    			68203
    		],
    		[
    			137,
    			-310
    		],
    		[
    			112,
    			-357
    		],
    		[
    			266,
    			-260
    		],
    		[
    			7,
    			-520
    		],
    		[
    			133,
    			-96
    		],
    		[
    			23,
    			-272
    		],
    		[
    			-400,
    			-305
    		],
    		[
    			-105,
    			-687
    		]
    	],
    	[
    		[
    			67082,
    			65396
    		],
    		[
    			-523,
    			179
    		],
    		[
    			-303,
    			136
    		],
    		[
    			-313,
    			76
    		],
    		[
    			-118,
    			725
    		],
    		[
    			-133,
    			105
    		],
    		[
    			-214,
    			-106
    		],
    		[
    			-280,
    			-286
    		],
    		[
    			-339,
    			196
    		],
    		[
    			-281,
    			454
    		],
    		[
    			-267,
    			168
    		],
    		[
    			-186,
    			561
    		],
    		[
    			-205,
    			788
    		],
    		[
    			-149,
    			-96
    		],
    		[
    			-177,
    			196
    		],
    		[
    			-104,
    			-231
    		]
    	],
    	[
    		[
    			63490,
    			68261
    		],
    		[
    			-153,
    			311
    		],
    		[
    			-3,
    			314
    		],
    		[
    			-89,
    			0
    		],
    		[
    			46,
    			428
    		],
    		[
    			-143,
    			449
    		],
    		[
    			-340,
    			324
    		],
    		[
    			-193,
    			562
    		],
    		[
    			65,
    			461
    		],
    		[
    			139,
    			204
    		],
    		[
    			-21,
    			345
    		],
    		[
    			-182,
    			177
    		],
    		[
    			-180,
    			705
    		]
    	],
    	[
    		[
    			62436,
    			72541
    		],
    		[
    			-152,
    			473
    		],
    		[
    			55,
    			183
    		],
    		[
    			-87,
    			678
    		],
    		[
    			190,
    			168
    		]
    	],
    	[
    		[
    			63578,
    			73220
    		],
    		[
    			88,
    			-436
    		],
    		[
    			263,
    			-123
    		],
    		[
    			193,
    			-296
    		],
    		[
    			395,
    			-102
    		],
    		[
    			434,
    			156
    		],
    		[
    			27,
    			139
    		]
    	],
    	[
    		[
    			63490,
    			68261
    		],
    		[
    			-164,
    			29
    		]
    	],
    	[
    		[
    			63326,
    			68290
    		],
    		[
    			-187,
    			49
    		],
    		[
    			-204,
    			-567
    		]
    	],
    	[
    		[
    			62935,
    			67772
    		],
    		[
    			-516,
    			47
    		],
    		[
    			-784,
    			1188
    		],
    		[
    			-413,
    			414
    		],
    		[
    			-335,
    			160
    		]
    	],
    	[
    		[
    			60887,
    			69581
    		],
    		[
    			-112,
    			720
    		]
    	],
    	[
    		[
    			60775,
    			70301
    		],
    		[
    			615,
    			614
    		],
    		[
    			105,
    			715
    		],
    		[
    			-26,
    			431
    		],
    		[
    			152,
    			146
    		],
    		[
    			142,
    			369
    		]
    	],
    	[
    		[
    			61763,
    			72576
    		],
    		[
    			119,
    			92
    		],
    		[
    			324,
    			-77
    		],
    		[
    			97,
    			-150
    		],
    		[
    			133,
    			100
    		]
    	],
    	[
    		[
    			45969,
    			89843
    		],
    		[
    			-64,
    			-382
    		],
    		[
    			314,
    			-403
    		],
    		[
    			-361,
    			-451
    		],
    		[
    			-801,
    			-405
    		],
    		[
    			-240,
    			-107
    		],
    		[
    			-365,
    			87
    		],
    		[
    			-775,
    			187
    		],
    		[
    			273,
    			261
    		],
    		[
    			-605,
    			289
    		],
    		[
    			492,
    			114
    		],
    		[
    			-12,
    			174
    		],
    		[
    			-583,
    			137
    		],
    		[
    			188,
    			385
    		],
    		[
    			421,
    			87
    		],
    		[
    			433,
    			-400
    		],
    		[
    			422,
    			321
    		],
    		[
    			349,
    			-167
    		],
    		[
    			453,
    			315
    		],
    		[
    			461,
    			-42
    		]
    	],
    	[
    		[
    			59922,
    			69905
    		],
    		[
    			-49,
    			-186
    		]
    	],
    	[
    		[
    			59873,
    			69719
    		],
    		[
    			-100,
    			82
    		],
    		[
    			-58,
    			-394
    		],
    		[
    			69,
    			-66
    		],
    		[
    			-71,
    			-81
    		],
    		[
    			-12,
    			-156
    		],
    		[
    			131,
    			80
    		]
    	],
    	[
    		[
    			59832,
    			69184
    		],
    		[
    			7,
    			-230
    		],
    		[
    			-139,
    			-944
    		]
    	],
    	[
    		[
    			59518,
    			69025
    		],
    		[
    			80,
    			194
    		],
    		[
    			-19,
    			34
    		],
    		[
    			74,
    			276
    		],
    		[
    			56,
    			446
    		],
    		[
    			40,
    			149
    		],
    		[
    			8,
    			6
    		]
    	],
    	[
    		[
    			59757,
    			70130
    		],
    		[
    			93,
    			-1
    		],
    		[
    			25,
    			104
    		],
    		[
    			75,
    			8
    		]
    	],
    	[
    		[
    			59950,
    			70241
    		],
    		[
    			4,
    			-242
    		],
    		[
    			-38,
    			-90
    		],
    		[
    			6,
    			-4
    		]
    	],
    	[
    		[
    			54311,
    			73167
    		],
    		[
    			-100,
    			-465
    		],
    		[
    			41,
    			-183
    		],
    		[
    			-58,
    			-303
    		],
    		[
    			-213,
    			222
    		],
    		[
    			-141,
    			64
    		],
    		[
    			-387,
    			300
    		],
    		[
    			38,
    			304
    		],
    		[
    			325,
    			-54
    		],
    		[
    			284,
    			64
    		],
    		[
    			211,
    			51
    		]
    	],
    	[
    		[
    			52558,
    			74927
    		],
    		[
    			166,
    			-419
    		],
    		[
    			-39,
    			-782
    		],
    		[
    			-126,
    			38
    		],
    		[
    			-113,
    			-197
    		],
    		[
    			-105,
    			156
    		],
    		[
    			-11,
    			713
    		],
    		[
    			-64,
    			338
    		],
    		[
    			153,
    			-30
    		],
    		[
    			139,
    			183
    		]
    	],
    	[
    		[
    			53835,
    			78058
    		],
    		[
    			-31,
    			-291
    		],
    		[
    			67,
    			-251
    		]
    	],
    	[
    		[
    			53871,
    			77516
    		],
    		[
    			-221,
    			86
    		],
    		[
    			-226,
    			-210
    		],
    		[
    			15,
    			-293
    		],
    		[
    			-34,
    			-168
    		],
    		[
    			91,
    			-301
    		],
    		[
    			261,
    			-298
    		],
    		[
    			140,
    			-488
    		],
    		[
    			309,
    			-476
    		],
    		[
    			217,
    			3
    		],
    		[
    			68,
    			-130
    		],
    		[
    			-78,
    			-118
    		],
    		[
    			249,
    			-214
    		],
    		[
    			204,
    			-178
    		],
    		[
    			238,
    			-308
    		],
    		[
    			29,
    			-111
    		],
    		[
    			-52,
    			-211
    		],
    		[
    			-154,
    			276
    		],
    		[
    			-242,
    			97
    		],
    		[
    			-116,
    			-382
    		],
    		[
    			200,
    			-219
    		],
    		[
    			-33,
    			-309
    		],
    		[
    			-116,
    			-35
    		],
    		[
    			-148,
    			-506
    		],
    		[
    			-116,
    			-46
    		],
    		[
    			1,
    			181
    		],
    		[
    			57,
    			317
    		],
    		[
    			60,
    			126
    		],
    		[
    			-108,
    			342
    		],
    		[
    			-85,
    			298
    		],
    		[
    			-115,
    			74
    		],
    		[
    			-82,
    			255
    		],
    		[
    			-179,
    			107
    		],
    		[
    			-120,
    			238
    		],
    		[
    			-206,
    			38
    		],
    		[
    			-217,
    			267
    		],
    		[
    			-254,
    			384
    		],
    		[
    			-189,
    			340
    		],
    		[
    			-86,
    			585
    		],
    		[
    			-138,
    			68
    		],
    		[
    			-226,
    			195
    		],
    		[
    			-128,
    			-80
    		],
    		[
    			-161,
    			-274
    		],
    		[
    			-115,
    			-43
    		]
    	],
    	[
    		[
    			28453,
    			61504
    		],
    		[
    			187,
    			-53
    		],
    		[
    			147,
    			-142
    		],
    		[
    			46,
    			-161
    		],
    		[
    			-195,
    			-11
    		],
    		[
    			-84,
    			-99
    		],
    		[
    			-156,
    			95
    		],
    		[
    			-159,
    			215
    		],
    		[
    			34,
    			135
    		],
    		[
    			116,
    			41
    		],
    		[
    			64,
    			-20
    		]
    	],
    	[
    		[
    			59922,
    			69905
    		],
    		[
    			309,
    			-234
    		],
    		[
    			544,
    			630
    		]
    	],
    	[
    		[
    			60887,
    			69581
    		],
    		[
    			-53,
    			-89
    		],
    		[
    			-556,
    			-296
    		],
    		[
    			277,
    			-591
    		],
    		[
    			-92,
    			-101
    		],
    		[
    			-46,
    			-197
    		],
    		[
    			-212,
    			-82
    		],
    		[
    			-66,
    			-213
    		],
    		[
    			-120,
    			-182
    		],
    		[
    			-310,
    			94
    		]
    	],
    	[
    		[
    			59709,
    			67924
    		],
    		[
    			-9,
    			86
    		]
    	],
    	[
    		[
    			59832,
    			69184
    		],
    		[
    			41,
    			173
    		],
    		[
    			0,
    			362
    		]
    	],
    	[
    		[
    			87399,
    			70756
    		],
    		[
    			35,
    			-203
    		],
    		[
    			-156,
    			-357
    		],
    		[
    			-114,
    			189
    		],
    		[
    			-143,
    			-137
    		],
    		[
    			-73,
    			-346
    		],
    		[
    			-181,
    			168
    		],
    		[
    			2,
    			281
    		],
    		[
    			154,
    			352
    		],
    		[
    			158,
    			-68
    		],
    		[
    			114,
    			248
    		],
    		[
    			204,
    			-127
    		]
    	],
    	[
    		[
    			89159,
    			72524
    		],
    		[
    			-104,
    			-472
    		],
    		[
    			48,
    			-296
    		],
    		[
    			-145,
    			-416
    		],
    		[
    			-355,
    			-278
    		],
    		[
    			-488,
    			-36
    		],
    		[
    			-396,
    			-675
    		],
    		[
    			-186,
    			227
    		],
    		[
    			-12,
    			442
    		],
    		[
    			-483,
    			-130
    		],
    		[
    			-329,
    			-279
    		],
    		[
    			-325,
    			-11
    		],
    		[
    			282,
    			-435
    		],
    		[
    			-186,
    			-1004
    		],
    		[
    			-179,
    			-248
    		],
    		[
    			-135,
    			229
    		],
    		[
    			69,
    			533
    		],
    		[
    			-176,
    			172
    		],
    		[
    			-113,
    			405
    		],
    		[
    			263,
    			182
    		],
    		[
    			145,
    			371
    		],
    		[
    			280,
    			306
    		],
    		[
    			203,
    			403
    		],
    		[
    			553,
    			177
    		],
    		[
    			297,
    			-121
    		],
    		[
    			291,
    			1050
    		],
    		[
    			185,
    			-282
    		],
    		[
    			408,
    			591
    		],
    		[
    			158,
    			229
    		],
    		[
    			174,
    			723
    		],
    		[
    			-47,
    			664
    		],
    		[
    			117,
    			374
    		],
    		[
    			295,
    			108
    		],
    		[
    			152,
    			-819
    		],
    		[
    			-9,
    			-479
    		],
    		[
    			-256,
    			-595
    		],
    		[
    			4,
    			-610
    		]
    	],
    	[
    		[
    			89974,
    			76679
    		],
    		[
    			195,
    			-126
    		],
    		[
    			197,
    			250
    		],
    		[
    			62,
    			-663
    		],
    		[
    			-412,
    			-162
    		],
    		[
    			-244,
    			-587
    		],
    		[
    			-436,
    			404
    		],
    		[
    			-152,
    			-646
    		],
    		[
    			-308,
    			-9
    		],
    		[
    			-39,
    			587
    		],
    		[
    			138,
    			455
    		],
    		[
    			296,
    			33
    		],
    		[
    			81,
    			817
    		],
    		[
    			83,
    			460
    		],
    		[
    			326,
    			-615
    		],
    		[
    			213,
    			-198
    		]
    	],
    	[
    		[
    			69711,
    			75551
    		],
    		[
    			-159,
    			-109
    		],
    		[
    			-367,
    			-412
    		],
    		[
    			-121,
    			-422
    		],
    		[
    			-104,
    			-4
    		],
    		[
    			-76,
    			280
    		],
    		[
    			-353,
    			19
    		],
    		[
    			-57,
    			484
    		],
    		[
    			-135,
    			4
    		],
    		[
    			21,
    			593
    		],
    		[
    			-333,
    			431
    		],
    		[
    			-476,
    			-46
    		],
    		[
    			-326,
    			-86
    		],
    		[
    			-265,
    			533
    		],
    		[
    			-227,
    			223
    		],
    		[
    			-431,
    			423
    		],
    		[
    			-52,
    			51
    		],
    		[
    			-715,
    			-349
    		],
    		[
    			11,
    			-2178
    		]
    	],
    	[
    		[
    			65546,
    			74986
    		],
    		[
    			-142,
    			-29
    		],
    		[
    			-195,
    			463
    		],
    		[
    			-188,
    			166
    		],
    		[
    			-315,
    			-123
    		],
    		[
    			-123,
    			-197
    		]
    	],
    	[
    		[
    			64583,
    			75266
    		],
    		[
    			-15,
    			144
    		],
    		[
    			68,
    			246
    		],
    		[
    			-53,
    			206
    		],
    		[
    			-322,
    			202
    		],
    		[
    			-125,
    			530
    		],
    		[
    			-154,
    			150
    		],
    		[
    			-9,
    			192
    		],
    		[
    			270,
    			-56
    		],
    		[
    			11,
    			432
    		],
    		[
    			236,
    			96
    		],
    		[
    			243,
    			-88
    		],
    		[
    			50,
    			576
    		],
    		[
    			-50,
    			365
    		],
    		[
    			-278,
    			-28
    		],
    		[
    			-236,
    			144
    		],
    		[
    			-321,
    			-260
    		],
    		[
    			-259,
    			-124
    		]
    	],
    	[
    		[
    			63639,
    			77993
    		],
    		[
    			-142,
    			96
    		],
    		[
    			29,
    			304
    		],
    		[
    			-177,
    			395
    		],
    		[
    			-207,
    			-17
    		],
    		[
    			-235,
    			401
    		],
    		[
    			160,
    			448
    		],
    		[
    			-81,
    			120
    		],
    		[
    			222,
    			649
    		],
    		[
    			285,
    			-342
    		],
    		[
    			35,
    			431
    		],
    		[
    			573,
    			643
    		],
    		[
    			434,
    			15
    		],
    		[
    			612,
    			-409
    		],
    		[
    			329,
    			-239
    		],
    		[
    			295,
    			249
    		],
    		[
    			440,
    			12
    		],
    		[
    			356,
    			-306
    		],
    		[
    			80,
    			175
    		],
    		[
    			391,
    			-25
    		],
    		[
    			69,
    			280
    		],
    		[
    			-450,
    			406
    		],
    		[
    			267,
    			288
    		],
    		[
    			-52,
    			161
    		],
    		[
    			266,
    			153
    		],
    		[
    			-200,
    			405
    		],
    		[
    			127,
    			202
    		],
    		[
    			1039,
    			205
    		],
    		[
    			136,
    			146
    		],
    		[
    			695,
    			218
    		],
    		[
    			250,
    			245
    		],
    		[
    			499,
    			-127
    		],
    		[
    			88,
    			-612
    		],
    		[
    			290,
    			144
    		],
    		[
    			356,
    			-202
    		],
    		[
    			-23,
    			-322
    		],
    		[
    			267,
    			33
    		],
    		[
    			696,
    			558
    		],
    		[
    			-102,
    			-185
    		],
    		[
    			355,
    			-457
    		],
    		[
    			620,
    			-1500
    		],
    		[
    			148,
    			309
    		],
    		[
    			383,
    			-340
    		],
    		[
    			399,
    			151
    		],
    		[
    			154,
    			-106
    		],
    		[
    			133,
    			-341
    		],
    		[
    			194,
    			-115
    		],
    		[
    			119,
    			-251
    		],
    		[
    			358,
    			79
    		],
    		[
    			147,
    			-361
    		]
    	],
    	[
    		[
    			72294,
    			75601
    		],
    		[
    			-171,
    			87
    		],
    		[
    			-140,
    			212
    		],
    		[
    			-412,
    			62
    		],
    		[
    			-461,
    			16
    		],
    		[
    			-100,
    			-65
    		],
    		[
    			-396,
    			248
    		],
    		[
    			-158,
    			-122
    		],
    		[
    			-43,
    			-349
    		],
    		[
    			-457,
    			204
    		],
    		[
    			-183,
    			-84
    		],
    		[
    			-62,
    			-259
    		]
    	],
    	[
    		[
    			61551,
    			49585
    		],
    		[
    			-195,
    			-236
    		],
    		[
    			-68,
    			-246
    		],
    		[
    			-104,
    			-44
    		],
    		[
    			-40,
    			-416
    		],
    		[
    			-89,
    			-238
    		],
    		[
    			-54,
    			-393
    		],
    		[
    			-112,
    			-195
    		]
    	],
    	[
    		[
    			60889,
    			47817
    		],
    		[
    			-399,
    			590
    		],
    		[
    			-19,
    			343
    		],
    		[
    			-1007,
    			1203
    		],
    		[
    			-47,
    			65
    		]
    	],
    	[
    		[
    			59417,
    			50018
    		],
    		[
    			-3,
    			627
    		],
    		[
    			80,
    			239
    		],
    		[
    			137,
    			391
    		],
    		[
    			101,
    			431
    		],
    		[
    			-123,
    			678
    		],
    		[
    			-32,
    			296
    		],
    		[
    			-132,
    			411
    		]
    	],
    	[
    		[
    			59445,
    			53091
    		],
    		[
    			171,
    			352
    		],
    		[
    			188,
    			390
    		]
    	],
    	[
    		[
    			61626,
    			52895
    		],
    		[
    			-243,
    			-670
    		],
    		[
    			3,
    			-2152
    		],
    		[
    			165,
    			-488
    		]
    	],
    	[
    		[
    			70465,
    			73876
    		],
    		[
    			-526,
    			-89
    		],
    		[
    			-343,
    			192
    		],
    		[
    			-301,
    			-46
    		],
    		[
    			26,
    			340
    		],
    		[
    			303,
    			-98
    		],
    		[
    			101,
    			182
    		]
    	],
    	[
    		[
    			69725,
    			74357
    		],
    		[
    			212,
    			-58
    		],
    		[
    			355,
    			425
    		],
    		[
    			-329,
    			311
    		],
    		[
    			-198,
    			-147
    		],
    		[
    			-205,
    			223
    		],
    		[
    			234,
    			382
    		],
    		[
    			-83,
    			58
    		]
    	],
    	[
    		[
    			78495,
    			57780
    		],
    		[
    			-66,
    			713
    		],
    		[
    			178,
    			492
    		],
    		[
    			359,
    			112
    		],
    		[
    			261,
    			-84
    		]
    	],
    	[
    		[
    			79227,
    			59013
    		],
    		[
    			229,
    			-232
    		],
    		[
    			126,
    			407
    		],
    		[
    			246,
    			-217
    		]
    	],
    	[
    		[
    			79828,
    			58971
    		],
    		[
    			64,
    			-394
    		],
    		[
    			-34,
    			-708
    		],
    		[
    			-467,
    			-455
    		],
    		[
    			122,
    			-358
    		],
    		[
    			-292,
    			-43
    		],
    		[
    			-240,
    			-238
    		]
    	],
    	[
    		[
    			78981,
    			56775
    		],
    		[
    			-233,
    			87
    		],
    		[
    			-112,
    			307
    		],
    		[
    			-141,
    			611
    		]
    	],
    	[
    		[
    			85652,
    			73393
    		],
    		[
    			240,
    			-697
    		],
    		[
    			68,
    			-383
    		],
    		[
    			3,
    			-681
    		],
    		[
    			-105,
    			-325
    		],
    		[
    			-252,
    			-113
    		],
    		[
    			-222,
    			-245
    		],
    		[
    			-250,
    			-51
    		],
    		[
    			-31,
    			322
    		],
    		[
    			51,
    			443
    		],
    		[
    			-122,
    			615
    		],
    		[
    			206,
    			99
    		],
    		[
    			-190,
    			506
    		]
    	],
    	[
    		[
    			85048,
    			72883
    		],
    		[
    			17,
    			54
    		],
    		[
    			124,
    			-21
    		],
    		[
    			108,
    			266
    		],
    		[
    			197,
    			29
    		],
    		[
    			118,
    			39
    		],
    		[
    			40,
    			143
    		]
    	],
    	[
    		[
    			55575,
    			75742
    		],
    		[
    			52,
    			132
    		]
    	],
    	[
    		[
    			55627,
    			75874
    		],
    		[
    			66,
    			43
    		],
    		[
    			38,
    			196
    		],
    		[
    			50,
    			33
    		],
    		[
    			40,
    			-84
    		],
    		[
    			52,
    			-36
    		],
    		[
    			36,
    			-94
    		],
    		[
    			46,
    			-28
    		],
    		[
    			54,
    			-110
    		],
    		[
    			39,
    			4
    		],
    		[
    			-31,
    			-144
    		],
    		[
    			-33,
    			-71
    		],
    		[
    			9,
    			-44
    		]
    	],
    	[
    		[
    			55993,
    			75539
    		],
    		[
    			-62,
    			-23
    		],
    		[
    			-164,
    			-91
    		],
    		[
    			-13,
    			-121
    		],
    		[
    			-35,
    			5
    		]
    	],
    	[
    		[
    			63326,
    			68290
    		],
    		[
    			58,
    			-261
    		],
    		[
    			-25,
    			-135
    		],
    		[
    			89,
    			-445
    		]
    	],
    	[
    		[
    			63448,
    			67449
    		],
    		[
    			-196,
    			-16
    		],
    		[
    			-69,
    			282
    		],
    		[
    			-248,
    			57
    		]
    	],
    	[
    		[
    			79227,
    			59013
    		],
    		[
    			90,
    			266
    		],
    		[
    			12,
    			500
    		],
    		[
    			-224,
    			515
    		],
    		[
    			-18,
    			583
    		],
    		[
    			-211,
    			480
    		],
    		[
    			-210,
    			40
    		],
    		[
    			-56,
    			-205
    		],
    		[
    			-163,
    			-17
    		],
    		[
    			-83,
    			104
    		],
    		[
    			-293,
    			-353
    		],
    		[
    			-6,
    			530
    		],
    		[
    			68,
    			623
    		],
    		[
    			-188,
    			27
    		],
    		[
    			-16,
    			355
    		],
    		[
    			-120,
    			182
    		]
    	],
    	[
    		[
    			77809,
    			62643
    		],
    		[
    			59,
    			218
    		],
    		[
    			237,
    			384
    		]
    	],
    	[
    		[
    			78380,
    			63852
    		],
    		[
    			162,
    			-466
    		],
    		[
    			125,
    			-537
    		],
    		[
    			342,
    			-5
    		],
    		[
    			108,
    			-515
    		],
    		[
    			-178,
    			-155
    		],
    		[
    			-80,
    			-212
    		],
    		[
    			333,
    			-353
    		],
    		[
    			231,
    			-699
    		],
    		[
    			175,
    			-520
    		],
    		[
    			210,
    			-411
    		],
    		[
    			70,
    			-418
    		],
    		[
    			-50,
    			-590
    		]
    	],
    	[
    		[
    			59757,
    			70130
    		],
    		[
    			99,
    			482
    		],
    		[
    			138,
    			416
    		],
    		[
    			5,
    			21
    		]
    	],
    	[
    		[
    			59999,
    			71049
    		],
    		[
    			125,
    			-31
    		],
    		[
    			45,
    			-231
    		],
    		[
    			-151,
    			-223
    		],
    		[
    			-68,
    			-323
    		]
    	],
    	[
    		[
    			47857,
    			53158
    		],
    		[
    			-73,
    			-5
    		],
    		[
    			-286,
    			282
    		],
    		[
    			-252,
    			449
    		],
    		[
    			-237,
    			324
    		],
    		[
    			-187,
    			381
    		]
    	],
    	[
    		[
    			46822,
    			54589
    		],
    		[
    			66,
    			189
    		],
    		[
    			15,
    			172
    		],
    		[
    			126,
    			320
    		],
    		[
    			129,
    			276
    		]
    	],
    	[
    		[
    			54125,
    			64088
    		],
    		[
    			-197,
    			-220
    		],
    		[
    			-156,
    			324
    		],
    		[
    			-439,
    			255
    		]
    	],
    	[
    		[
    			52633,
    			68486
    		],
    		[
    			136,
    			137
    		],
    		[
    			24,
    			250
    		],
    		[
    			-30,
    			244
    		],
    		[
    			191,
    			228
    		],
    		[
    			86,
    			189
    		],
    		[
    			135,
    			170
    		],
    		[
    			16,
    			454
    		]
    	],
    	[
    		[
    			53191,
    			70158
    		],
    		[
    			326,
    			-204
    		],
    		[
    			117,
    			51
    		],
    		[
    			232,
    			-98
    		],
    		[
    			368,
    			-264
    		],
    		[
    			130,
    			-526
    		],
    		[
    			250,
    			-114
    		],
    		[
    			391,
    			-248
    		],
    		[
    			296,
    			-293
    		],
    		[
    			136,
    			153
    		],
    		[
    			133,
    			272
    		],
    		[
    			-65,
    			452
    		],
    		[
    			87,
    			288
    		],
    		[
    			200,
    			277
    		],
    		[
    			192,
    			80
    		],
    		[
    			375,
    			-121
    		],
    		[
    			95,
    			-264
    		],
    		[
    			104,
    			-2
    		],
    		[
    			88,
    			-101
    		],
    		[
    			276,
    			-70
    		],
    		[
    			68,
    			-195
    		]
    	],
    	[
    		[
    			56944,
    			63578
    		],
    		[
    			0,
    			-1180
    		],
    		[
    			-320,
    			-2
    		],
    		[
    			-3,
    			-248
    		]
    	],
    	[
    		[
    			56621,
    			62148
    		],
    		[
    			-1108,
    			1131
    		],
    		[
    			-1108,
    			1132
    		],
    		[
    			-280,
    			-323
    		]
    	],
    	[
    		[
    			72718,
    			55024
    		],
    		[
    			-42,
    			-615
    		],
    		[
    			-116,
    			-168
    		],
    		[
    			-242,
    			-135
    		],
    		[
    			-132,
    			470
    		],
    		[
    			-49,
    			849
    		],
    		[
    			126,
    			959
    		],
    		[
    			192,
    			-328
    		],
    		[
    			129,
    			-416
    		],
    		[
    			134,
    			-616
    		]
    	],
    	[
    		[
    			58049,
    			33472
    		],
    		[
    			96,
    			-178
    		],
    		[
    			-85,
    			-288
    		],
    		[
    			-47,
    			-192
    		],
    		[
    			-155,
    			-93
    		],
    		[
    			-51,
    			-188
    		],
    		[
    			-99,
    			-59
    		],
    		[
    			-209,
    			454
    		],
    		[
    			148,
    			374
    		],
    		[
    			151,
    			232
    		],
    		[
    			130,
    			120
    		],
    		[
    			121,
    			-182
    		]
    	],
    	[
    		[
    			56314,
    			82678
    		],
    		[
    			-23,
    			150
    		],
    		[
    			30,
    			162
    		],
    		[
    			-123,
    			94
    		],
    		[
    			-291,
    			103
    		]
    	],
    	[
    		[
    			55907,
    			83187
    		],
    		[
    			-59,
    			497
    		]
    	],
    	[
    		[
    			55848,
    			83684
    		],
    		[
    			318,
    			181
    		],
    		[
    			466,
    			-38
    		],
    		[
    			273,
    			59
    		],
    		[
    			39,
    			-123
    		],
    		[
    			148,
    			-38
    		],
    		[
    			267,
    			-287
    		]
    	],
    	[
    		[
    			56523,
    			82432
    		],
    		[
    			-67,
    			182
    		],
    		[
    			-142,
    			64
    		]
    	],
    	[
    		[
    			55848,
    			83684
    		],
    		[
    			10,
    			445
    		],
    		[
    			136,
    			371
    		],
    		[
    			262,
    			202
    		],
    		[
    			221,
    			-442
    		],
    		[
    			223,
    			12
    		],
    		[
    			53,
    			453
    		]
    	],
    	[
    		[
    			57579,
    			84537
    		],
    		[
    			134,
    			-136
    		],
    		[
    			24,
    			-287
    		],
    		[
    			89,
    			-348
    		]
    	],
    	[
    		[
    			47592,
    			66920
    		],
    		[
    			-42,
    			0
    		],
    		[
    			7,
    			-317
    		],
    		[
    			-172,
    			-19
    		],
    		[
    			-90,
    			-134
    		],
    		[
    			-126,
    			0
    		],
    		[
    			-100,
    			76
    		],
    		[
    			-234,
    			-63
    		],
    		[
    			-91,
    			-460
    		],
    		[
    			-86,
    			-44
    		],
    		[
    			-131,
    			-745
    		],
    		[
    			-386,
    			-637
    		],
    		[
    			-92,
    			-816
    		],
    		[
    			-114,
    			-265
    		],
    		[
    			-33,
    			-213
    		],
    		[
    			-625,
    			-48
    		],
    		[
    			-5,
    			1
    		]
    	],
    	[
    		[
    			45272,
    			63236
    		],
    		[
    			13,
    			274
    		],
    		[
    			106,
    			161
    		],
    		[
    			91,
    			308
    		],
    		[
    			-18,
    			200
    		],
    		[
    			96,
    			417
    		],
    		[
    			155,
    			376
    		],
    		[
    			93,
    			95
    		],
    		[
    			74,
    			344
    		],
    		[
    			6,
    			315
    		],
    		[
    			100,
    			365
    		],
    		[
    			185,
    			216
    		],
    		[
    			177,
    			603
    		],
    		[
    			5,
    			8
    		],
    		[
    			139,
    			227
    		],
    		[
    			259,
    			65
    		],
    		[
    			218,
    			404
    		],
    		[
    			140,
    			158
    		],
    		[
    			232,
    			493
    		],
    		[
    			-70,
    			735
    		],
    		[
    			106,
    			508
    		],
    		[
    			37,
    			312
    		],
    		[
    			179,
    			399
    		],
    		[
    			278,
    			270
    		],
    		[
    			206,
    			244
    		],
    		[
    			186,
    			612
    		],
    		[
    			87,
    			362
    		],
    		[
    			205,
    			-2
    		],
    		[
    			167,
    			-251
    		],
    		[
    			264,
    			41
    		],
    		[
    			288,
    			-131
    		],
    		[
    			121,
    			-6
    		]
    	],
    	[
    		[
    			57394,
    			79070
    		],
    		[
    			66,
    			87
    		],
    		[
    			185,
    			58
    		],
    		[
    			204,
    			-184
    		],
    		[
    			115,
    			-22
    		],
    		[
    			125,
    			-159
    		],
    		[
    			-20,
    			-200
    		],
    		[
    			101,
    			-97
    		],
    		[
    			40,
    			-247
    		],
    		[
    			97,
    			-150
    		],
    		[
    			-19,
    			-88
    		],
    		[
    			52,
    			-60
    		],
    		[
    			-74,
    			-44
    		],
    		[
    			-164,
    			18
    		],
    		[
    			-27,
    			81
    		],
    		[
    			-58,
    			-47
    		],
    		[
    			20,
    			-106
    		],
    		[
    			-76,
    			-188
    		],
    		[
    			-49,
    			-203
    		],
    		[
    			-70,
    			-64
    		]
    	],
    	[
    		[
    			57842,
    			77455
    		],
    		[
    			-50,
    			270
    		],
    		[
    			30,
    			252
    		],
    		[
    			-9,
    			259
    		],
    		[
    			-160,
    			352
    		],
    		[
    			-89,
    			249
    		],
    		[
    			-86,
    			175
    		],
    		[
    			-84,
    			58
    		]
    	],
    	[
    		[
    			63761,
    			43212
    		],
    		[
    			74,
    			-251
    		],
    		[
    			69,
    			-390
    		],
    		[
    			45,
    			-711
    		],
    		[
    			72,
    			-276
    		],
    		[
    			-28,
    			-284
    		],
    		[
    			-49,
    			-174
    		],
    		[
    			-94,
    			347
    		],
    		[
    			-53,
    			-175
    		],
    		[
    			53,
    			-438
    		],
    		[
    			-24,
    			-250
    		],
    		[
    			-77,
    			-137
    		],
    		[
    			-18,
    			-500
    		],
    		[
    			-109,
    			-689
    		],
    		[
    			-137,
    			-814
    		],
    		[
    			-172,
    			-1120
    		],
    		[
    			-106,
    			-821
    		],
    		[
    			-125,
    			-685
    		],
    		[
    			-226,
    			-140
    		],
    		[
    			-243,
    			-250
    		],
    		[
    			-160,
    			151
    		],
    		[
    			-220,
    			211
    		],
    		[
    			-77,
    			312
    		],
    		[
    			-18,
    			524
    		],
    		[
    			-98,
    			471
    		],
    		[
    			-26,
    			425
    		],
    		[
    			50,
    			426
    		],
    		[
    			128,
    			102
    		],
    		[
    			1,
    			197
    		],
    		[
    			133,
    			447
    		],
    		[
    			25,
    			377
    		],
    		[
    			-65,
    			280
    		],
    		[
    			-52,
    			372
    		],
    		[
    			-23,
    			544
    		],
    		[
    			97,
    			331
    		],
    		[
    			38,
    			375
    		],
    		[
    			138,
    			22
    		],
    		[
    			155,
    			121
    		],
    		[
    			103,
    			107
    		],
    		[
    			122,
    			7
    		],
    		[
    			158,
    			337
    		],
    		[
    			229,
    			364
    		],
    		[
    			83,
    			297
    		],
    		[
    			-38,
    			253
    		],
    		[
    			118,
    			-71
    		],
    		[
    			153,
    			410
    		],
    		[
    			6,
    			356
    		],
    		[
    			92,
    			264
    		],
    		[
    			96,
    			-254
    		]
    	],
    	[
    		[
    			23016,
    			65864
    		],
    		[
    			-107,
    			-518
    		],
    		[
    			-49,
    			-426
    		],
    		[
    			-20,
    			-791
    		],
    		[
    			-27,
    			-289
    		],
    		[
    			48,
    			-322
    		],
    		[
    			86,
    			-288
    		],
    		[
    			56,
    			-458
    		],
    		[
    			184,
    			-440
    		],
    		[
    			65,
    			-337
    		],
    		[
    			109,
    			-291
    		],
    		[
    			295,
    			-157
    		],
    		[
    			114,
    			-247
    		],
    		[
    			244,
    			165
    		],
    		[
    			212,
    			60
    		],
    		[
    			208,
    			106
    		],
    		[
    			175,
    			101
    		],
    		[
    			176,
    			241
    		],
    		[
    			67,
    			345
    		],
    		[
    			22,
    			496
    		],
    		[
    			48,
    			173
    		],
    		[
    			188,
    			155
    		],
    		[
    			294,
    			137
    		],
    		[
    			246,
    			-21
    		],
    		[
    			169,
    			50
    		],
    		[
    			66,
    			-125
    		],
    		[
    			-9,
    			-285
    		],
    		[
    			-149,
    			-351
    		],
    		[
    			-66,
    			-360
    		],
    		[
    			51,
    			-103
    		],
    		[
    			-42,
    			-255
    		],
    		[
    			-69,
    			-461
    		],
    		[
    			-71,
    			152
    		],
    		[
    			-58,
    			-10
    		]
    	],
    	[
    		[
    			24381,
    			59170
    		],
    		[
    			-314,
    			636
    		],
    		[
    			-144,
    			191
    		],
    		[
    			-226,
    			155
    		],
    		[
    			-156,
    			-43
    		],
    		[
    			-223,
    			-223
    		],
    		[
    			-140,
    			-58
    		],
    		[
    			-196,
    			156
    		],
    		[
    			-208,
    			112
    		],
    		[
    			-260,
    			271
    		],
    		[
    			-208,
    			83
    		],
    		[
    			-314,
    			275
    		],
    		[
    			-233,
    			282
    		],
    		[
    			-70,
    			158
    		],
    		[
    			-155,
    			35
    		],
    		[
    			-284,
    			187
    		],
    		[
    			-116,
    			270
    		],
    		[
    			-299,
    			335
    		],
    		[
    			-139,
    			373
    		],
    		[
    			-66,
    			288
    		],
    		[
    			93,
    			57
    		],
    		[
    			-29,
    			169
    		],
    		[
    			64,
    			153
    		],
    		[
    			1,
    			204
    		],
    		[
    			-93,
    			266
    		],
    		[
    			-25,
    			235
    		],
    		[
    			-94,
    			298
    		],
    		[
    			-244,
    			587
    		],
    		[
    			-280,
    			462
    		],
    		[
    			-135,
    			368
    		],
    		[
    			-238,
    			241
    		],
    		[
    			-51,
    			145
    		],
    		[
    			42,
    			365
    		],
    		[
    			-142,
    			138
    		],
    		[
    			-164,
    			287
    		],
    		[
    			-69,
    			412
    		],
    		[
    			-149,
    			48
    		],
    		[
    			-162,
    			311
    		],
    		[
    			-130,
    			288
    		],
    		[
    			-12,
    			184
    		],
    		[
    			-149,
    			446
    		],
    		[
    			-99,
    			452
    		],
    		[
    			5,
    			227
    		],
    		[
    			-201,
    			234
    		],
    		[
    			-93,
    			-25
    		],
    		[
    			-159,
    			163
    		],
    		[
    			-44,
    			-240
    		],
    		[
    			46,
    			-284
    		],
    		[
    			27,
    			-444
    		],
    		[
    			95,
    			-243
    		],
    		[
    			206,
    			-407
    		],
    		[
    			46,
    			-139
    		],
    		[
    			42,
    			-42
    		],
    		[
    			37,
    			-203
    		],
    		[
    			49,
    			8
    		],
    		[
    			56,
    			-381
    		],
    		[
    			85,
    			-150
    		],
    		[
    			59,
    			-210
    		],
    		[
    			174,
    			-300
    		],
    		[
    			92,
    			-550
    		],
    		[
    			83,
    			-259
    		],
    		[
    			77,
    			-277
    		],
    		[
    			15,
    			-311
    		],
    		[
    			134,
    			-20
    		],
    		[
    			112,
    			-268
    		],
    		[
    			100,
    			-264
    		],
    		[
    			-6,
    			-106
    		],
    		[
    			-117,
    			-217
    		],
    		[
    			-49,
    			3
    		],
    		[
    			-74,
    			359
    		],
    		[
    			-181,
    			337
    		],
    		[
    			-201,
    			286
    		],
    		[
    			-142,
    			150
    		],
    		[
    			9,
    			432
    		],
    		[
    			-42,
    			320
    		],
    		[
    			-132,
    			183
    		],
    		[
    			-191,
    			264
    		],
    		[
    			-37,
    			-76
    		],
    		[
    			-70,
    			154
    		],
    		[
    			-171,
    			143
    		],
    		[
    			-164,
    			343
    		],
    		[
    			20,
    			44
    		],
    		[
    			115,
    			-33
    		],
    		[
    			103,
    			221
    		],
    		[
    			10,
    			266
    		],
    		[
    			-214,
    			422
    		],
    		[
    			-163,
    			163
    		],
    		[
    			-102,
    			369
    		],
    		[
    			-103,
    			388
    		],
    		[
    			-129,
    			472
    		],
    		[
    			-113,
    			531
    		]
    	],
    	[
    		[
    			17464,
    			69802
    		],
    		[
    			316,
    			46
    		],
    		[
    			353,
    			64
    		],
    		[
    			-26,
    			-116
    		],
    		[
    			419,
    			-287
    		],
    		[
    			634,
    			-416
    		],
    		[
    			552,
    			4
    		],
    		[
    			221,
    			0
    		],
    		[
    			0,
    			244
    		],
    		[
    			481,
    			0
    		],
    		[
    			102,
    			-210
    		],
    		[
    			142,
    			-186
    		],
    		[
    			165,
    			-260
    		],
    		[
    			92,
    			-309
    		],
    		[
    			69,
    			-325
    		],
    		[
    			144,
    			-178
    		],
    		[
    			230,
    			-177
    		],
    		[
    			175,
    			467
    		],
    		[
    			227,
    			11
    		],
    		[
    			196,
    			-236
    		],
    		[
    			139,
    			-404
    		],
    		[
    			96,
    			-346
    		],
    		[
    			164,
    			-337
    		],
    		[
    			61,
    			-414
    		],
    		[
    			78,
    			-277
    		],
    		[
    			217,
    			-184
    		],
    		[
    			197,
    			-130
    		],
    		[
    			108,
    			18
    		]
    	],
    	[
    		[
    			55993,
    			75539
    		],
    		[
    			95,
    			35
    		],
    		[
    			128,
    			9
    		]
    	],
    	[
    		[
    			46619,
    			59216
    		],
    		[
    			93,
    			107
    		],
    		[
    			47,
    			348
    		],
    		[
    			88,
    			14
    		],
    		[
    			194,
    			-165
    		],
    		[
    			157,
    			117
    		],
    		[
    			107,
    			-39
    		],
    		[
    			42,
    			131
    		],
    		[
    			1114,
    			9
    		],
    		[
    			62,
    			414
    		],
    		[
    			-48,
    			73
    		],
    		[
    			-134,
    			2550
    		],
    		[
    			-134,
    			2550
    		],
    		[
    			425,
    			10
    		]
    	],
    	[
    		[
    			51185,
    			61897
    		],
    		[
    			1,
    			-1361
    		],
    		[
    			-152,
    			-394
    		],
    		[
    			-24,
    			-364
    		],
    		[
    			-247,
    			-94
    		],
    		[
    			-379,
    			-51
    		],
    		[
    			-102,
    			-210
    		],
    		[
    			-178,
    			-23
    		]
    	],
    	[
    		[
    			46801,
    			57931
    		],
    		[
    			13,
    			184
    		],
    		[
    			-24,
    			229
    		],
    		[
    			-104,
    			166
    		],
    		[
    			-54,
    			338
    		],
    		[
    			-13,
    			368
    		]
    	],
    	[
    		[
    			77375,
    			56448
    		],
    		[
    			-27,
    			439
    		],
    		[
    			86,
    			452
    		],
    		[
    			-94,
    			350
    		],
    		[
    			23,
    			644
    		],
    		[
    			-113,
    			306
    		],
    		[
    			-90,
    			707
    		],
    		[
    			-50,
    			746
    		],
    		[
    			-121,
    			490
    		],
    		[
    			-183,
    			-297
    		],
    		[
    			-315,
    			-421
    		],
    		[
    			-156,
    			53
    		],
    		[
    			-172,
    			138
    		],
    		[
    			96,
    			732
    		],
    		[
    			-58,
    			554
    		],
    		[
    			-218,
    			681
    		],
    		[
    			34,
    			213
    		],
    		[
    			-163,
    			76
    		],
    		[
    			-197,
    			481
    		]
    	],
    	[
    		[
    			77809,
    			62643
    		],
    		[
    			-159,
    			-137
    		],
    		[
    			-162,
    			-256
    		],
    		[
    			-196,
    			-26
    		],
    		[
    			-127,
    			-639
    		],
    		[
    			-117,
    			-107
    		],
    		[
    			134,
    			-519
    		],
    		[
    			177,
    			-431
    		],
    		[
    			113,
    			-390
    		],
    		[
    			-101,
    			-514
    		],
    		[
    			-96,
    			-109
    		],
    		[
    			66,
    			-296
    		],
    		[
    			185,
    			-470
    		],
    		[
    			32,
    			-330
    		],
    		[
    			-4,
    			-274
    		],
    		[
    			108,
    			-539
    		],
    		[
    			-152,
    			-551
    		],
    		[
    			-135,
    			-607
    		]
    	],
    	[
    		[
    			55380,
    			75322
    		],
    		[
    			-58,
    			46
    		],
    		[
    			-78,
    			192
    		],
    		[
    			-120,
    			118
    		]
    	],
    	[
    		[
    			55338,
    			76294
    		],
    		[
    			74,
    			-101
    		],
    		[
    			40,
    			-82
    		],
    		[
    			91,
    			-63
    		],
    		[
    			106,
    			-123
    		],
    		[
    			-22,
    			-51
    		]
    	],
    	[
    		[
    			74375,
    			79706
    		],
    		[
    			292,
    			102
    		],
    		[
    			530,
    			509
    		],
    		[
    			423,
    			278
    		],
    		[
    			242,
    			-182
    		],
    		[
    			289,
    			-8
    		],
    		[
    			186,
    			-276
    		],
    		[
    			277,
    			-22
    		],
    		[
    			402,
    			-148
    		],
    		[
    			270,
    			411
    		],
    		[
    			-113,
    			348
    		],
    		[
    			288,
    			612
    		],
    		[
    			311,
    			-244
    		],
    		[
    			252,
    			-69
    		],
    		[
    			327,
    			-152
    		],
    		[
    			53,
    			-443
    		],
    		[
    			394,
    			-248
    		],
    		[
    			263,
    			109
    		],
    		[
    			351,
    			78
    		],
    		[
    			279,
    			-78
    		],
    		[
    			272,
    			-284
    		],
    		[
    			168,
    			-302
    		],
    		[
    			258,
    			6
    		],
    		[
    			350,
    			-96
    		],
    		[
    			255,
    			146
    		],
    		[
    			366,
    			98
    		],
    		[
    			407,
    			416
    		],
    		[
    			166,
    			-63
    		],
    		[
    			146,
    			-198
    		],
    		[
    			331,
    			49
    		]
    	],
    	[
    		[
    			59599,
    			43773
    		],
    		[
    			209,
    			48
    		],
    		[
    			334,
    			-166
    		],
    		[
    			73,
    			74
    		],
    		[
    			193,
    			16
    		],
    		[
    			99,
    			177
    		],
    		[
    			167,
    			-10
    		],
    		[
    			303,
    			230
    		],
    		[
    			221,
    			342
    		]
    	],
    	[
    		[
    			61198,
    			44484
    		],
    		[
    			45,
    			-265
    		],
    		[
    			-11,
    			-588
    		],
    		[
    			34,
    			-519
    		],
    		[
    			11,
    			-923
    		],
    		[
    			49,
    			-290
    		],
    		[
    			-83,
    			-422
    		],
    		[
    			-108,
    			-410
    		],
    		[
    			-177,
    			-366
    		],
    		[
    			-254,
    			-225
    		],
    		[
    			-313,
    			-287
    		],
    		[
    			-313,
    			-634
    		],
    		[
    			-107,
    			-108
    		],
    		[
    			-194,
    			-420
    		],
    		[
    			-115,
    			-136
    		],
    		[
    			-23,
    			-421
    		],
    		[
    			132,
    			-448
    		],
    		[
    			54,
    			-346
    		],
    		[
    			4,
    			-177
    		],
    		[
    			49,
    			29
    		],
    		[
    			-8,
    			-579
    		],
    		[
    			-45,
    			-275
    		],
    		[
    			65,
    			-101
    		],
    		[
    			-41,
    			-245
    		],
    		[
    			-116,
    			-211
    		],
    		[
    			-229,
    			-199
    		],
    		[
    			-334,
    			-320
    		],
    		[
    			-122,
    			-219
    		],
    		[
    			24,
    			-248
    		],
    		[
    			71,
    			-40
    		],
    		[
    			-24,
    			-311
    		]
    	],
    	[
    		[
    			59119,
    			34780
    		],
    		[
    			-211,
    			5
    		]
    	],
    	[
    		[
    			58908,
    			34785
    		],
    		[
    			-24,
    			261
    		],
    		[
    			-41,
    			265
    		]
    	],
    	[
    		[
    			58843,
    			35311
    		],
    		[
    			-23,
    			212
    		],
    		[
    			49,
    			659
    		],
    		[
    			-72,
    			419
    		],
    		[
    			-133,
    			832
    		]
    	],
    	[
    		[
    			58664,
    			37433
    		],
    		[
    			292,
    			671
    		],
    		[
    			74,
    			426
    		],
    		[
    			42,
    			53
    		],
    		[
    			31,
    			348
    		],
    		[
    			-45,
    			175
    		],
    		[
    			12,
    			442
    		],
    		[
    			54,
    			409
    		],
    		[
    			0,
    			748
    		],
    		[
    			-145,
    			190
    		],
    		[
    			-132,
    			43
    		],
    		[
    			-60,
    			146
    		],
    		[
    			-128,
    			125
    		],
    		[
    			-232,
    			-12
    		],
    		[
    			-18,
    			220
    		]
    	],
    	[
    		[
    			58409,
    			41417
    		],
    		[
    			-26,
    			421
    		],
    		[
    			843,
    			487
    		]
    	],
    	[
    		[
    			59226,
    			42325
    		],
    		[
    			159,
    			-284
    		],
    		[
    			77,
    			54
    		],
    		[
    			110,
    			-149
    		],
    		[
    			16,
    			-237
    		],
    		[
    			-59,
    			-274
    		],
    		[
    			21,
    			-417
    		],
    		[
    			181,
    			-365
    		],
    		[
    			85,
    			410
    		],
    		[
    			120,
    			124
    		],
    		[
    			-24,
    			760
    		],
    		[
    			-116,
    			427
    		],
    		[
    			-100,
    			191
    		],
    		[
    			-97,
    			-9
    		],
    		[
    			-77,
    			768
    		],
    		[
    			77,
    			449
    		]
    	],
    	[
    		[
    			46619,
    			59216
    		],
    		[
    			-184,
    			405
    		],
    		[
    			-168,
    			435
    		],
    		[
    			-184,
    			157
    		],
    		[
    			-133,
    			173
    		],
    		[
    			-155,
    			-6
    		],
    		[
    			-135,
    			-129
    		],
    		[
    			-138,
    			51
    		],
    		[
    			-96,
    			-189
    		]
    	],
    	[
    		[
    			45426,
    			60113
    		],
    		[
    			-24,
    			318
    		],
    		[
    			78,
    			291
    		],
    		[
    			34,
    			557
    		],
    		[
    			-30,
    			583
    		],
    		[
    			-34,
    			294
    		],
    		[
    			28,
    			295
    		],
    		[
    			-72,
    			281
    		],
    		[
    			-146,
    			255
    		]
    	],
    	[
    		[
    			45260,
    			62987
    		],
    		[
    			60,
    			197
    		],
    		[
    			1088,
    			-4
    		],
    		[
    			-53,
    			853
    		],
    		[
    			68,
    			304
    		],
    		[
    			261,
    			53
    		],
    		[
    			-9,
    			1512
    		],
    		[
    			911,
    			-31
    		],
    		[
    			1,
    			895
    		]
    	],
    	[
    		[
    			59226,
    			42325
    		],
    		[
    			-147,
    			153
    		],
    		[
    			85,
    			549
    		],
    		[
    			87,
    			205
    		],
    		[
    			-53,
    			490
    		],
    		[
    			56,
    			479
    		],
    		[
    			47,
    			160
    		],
    		[
    			-71,
    			501
    		],
    		[
    			-131,
    			264
    		]
    	],
    	[
    		[
    			59099,
    			45126
    		],
    		[
    			273,
    			-110
    		],
    		[
    			55,
    			-164
    		],
    		[
    			95,
    			-275
    		],
    		[
    			77,
    			-804
    		]
    	],
    	[
    		[
    			78372,
    			54256
    		],
    		[
    			64,
    			-56
    		],
    		[
    			164,
    			-356
    		],
    		[
    			116,
    			-396
    		],
    		[
    			16,
    			-398
    		],
    		[
    			-29,
    			-269
    		],
    		[
    			27,
    			-203
    		],
    		[
    			20,
    			-349
    		],
    		[
    			98,
    			-163
    		],
    		[
    			109,
    			-523
    		],
    		[
    			-5,
    			-199
    		],
    		[
    			-197,
    			-40
    		],
    		[
    			-263,
    			438
    		],
    		[
    			-329,
    			469
    		],
    		[
    			-32,
    			301
    		],
    		[
    			-161,
    			395
    		],
    		[
    			-38,
    			489
    		],
    		[
    			-100,
    			322
    		],
    		[
    			30,
    			431
    		],
    		[
    			-61,
    			250
    		]
    	],
    	[
    		[
    			77801,
    			54399
    		],
    		[
    			48,
    			105
    		],
    		[
    			227,
    			-258
    		],
    		[
    			22,
    			-304
    		],
    		[
    			183,
    			71
    		],
    		[
    			91,
    			243
    		]
    	],
    	[
    		[
    			80461,
    			51765
    		],
    		[
    			204,
    			-202
    		],
    		[
    			214,
    			110
    		],
    		[
    			56,
    			500
    		],
    		[
    			119,
    			112
    		],
    		[
    			333,
    			128
    		],
    		[
    			199,
    			467
    		],
    		[
    			137,
    			374
    		]
    	],
    	[
    		[
    			82069,
    			53798
    		],
    		[
    			214,
    			411
    		],
    		[
    			140,
    			462
    		],
    		[
    			112,
    			2
    		],
    		[
    			143,
    			-299
    		],
    		[
    			13,
    			-257
    		],
    		[
    			183,
    			-165
    		],
    		[
    			231,
    			-177
    		],
    		[
    			-20,
    			-232
    		],
    		[
    			-186,
    			-29
    		],
    		[
    			50,
    			-289
    		],
    		[
    			-205,
    			-201
    		]
    	],
    	[
    		[
    			54540,
    			33696
    		],
    		[
    			-207,
    			446
    		],
    		[
    			-108,
    			432
    		],
    		[
    			-62,
    			575
    		],
    		[
    			-68,
    			428
    		],
    		[
    			-93,
    			910
    		],
    		[
    			-7,
    			707
    		],
    		[
    			-35,
    			322
    		],
    		[
    			-108,
    			243
    		],
    		[
    			-144,
    			489
    		],
    		[
    			-146,
    			708
    		],
    		[
    			-60,
    			371
    		],
    		[
    			-226,
    			577
    		],
    		[
    			-17,
    			453
    		]
    	],
    	[
    		[
    			56448,
    			40227
    		],
    		[
    			228,
    			134
    		],
    		[
    			180,
    			-34
    		],
    		[
    			109,
    			-133
    		],
    		[
    			2,
    			-49
    		]
    	],
    	[
    		[
    			55526,
    			35946
    		],
    		[
    			0,
    			-2182
    		],
    		[
    			-248,
    			-302
    		],
    		[
    			-149,
    			-43
    		],
    		[
    			-175,
    			112
    		],
    		[
    			-125,
    			43
    		],
    		[
    			-47,
    			252
    		],
    		[
    			-109,
    			162
    		],
    		[
    			-133,
    			-292
    		]
    	],
    	[
    		[
    			96049,
    			38125
    		],
    		[
    			228,
    			-366
    		],
    		[
    			144,
    			-272
    		],
    		[
    			-105,
    			-142
    		],
    		[
    			-153,
    			160
    		],
    		[
    			-199,
    			266
    		],
    		[
    			-179,
    			313
    		],
    		[
    			-184,
    			416
    		],
    		[
    			-38,
    			201
    		],
    		[
    			119,
    			-9
    		],
    		[
    			156,
    			-201
    		],
    		[
    			122,
    			-200
    		],
    		[
    			89,
    			-166
    		]
    	],
    	[
    		[
    			54125,
    			64088
    		],
    		[
    			68,
    			-919
    		],
    		[
    			104,
    			-153
    		],
    		[
    			4,
    			-188
    		],
    		[
    			116,
    			-203
    		],
    		[
    			-60,
    			-254
    		],
    		[
    			-107,
    			-1199
    		],
    		[
    			-15,
    			-769
    		],
    		[
    			-354,
    			-557
    		],
    		[
    			-120,
    			-778
    		],
    		[
    			115,
    			-219
    		],
    		[
    			0,
    			-380
    		],
    		[
    			178,
    			-13
    		],
    		[
    			-28,
    			-279
    		]
    	],
    	[
    		[
    			53939,
    			57955
    		],
    		[
    			-52,
    			-13
    		],
    		[
    			-188,
    			647
    		],
    		[
    			-65,
    			24
    		],
    		[
    			-217,
    			-331
    		],
    		[
    			-215,
    			173
    		],
    		[
    			-150,
    			34
    		],
    		[
    			-80,
    			-83
    		],
    		[
    			-163,
    			18
    		],
    		[
    			-164,
    			-252
    		],
    		[
    			-141,
    			-14
    		],
    		[
    			-337,
    			305
    		],
    		[
    			-131,
    			-145
    		],
    		[
    			-142,
    			10
    		],
    		[
    			-104,
    			223
    		],
    		[
    			-279,
    			221
    		],
    		[
    			-298,
    			-70
    		],
    		[
    			-72,
    			-128
    		],
    		[
    			-39,
    			-340
    		],
    		[
    			-80,
    			-238
    		],
    		[
    			-19,
    			-527
    		]
    	],
    	[
    		[
    			52361,
    			53399
    		],
    		[
    			-289,
    			-213
    		],
    		[
    			-105,
    			31
    		],
    		[
    			-107,
    			-132
    		],
    		[
    			-222,
    			13
    		],
    		[
    			-149,
    			370
    		],
    		[
    			-91,
    			427
    		],
    		[
    			-197,
    			389
    		],
    		[
    			-209,
    			-7
    		],
    		[
    			-245,
    			1
    		]
    	],
    	[
    		[
    			26191,
    			57131
    		],
    		[
    			-96,
    			186
    		],
    		[
    			-130,
    			238
    		],
    		[
    			-61,
    			200
    		],
    		[
    			-117,
    			185
    		],
    		[
    			-140,
    			267
    		],
    		[
    			31,
    			91
    		],
    		[
    			46,
    			-88
    		],
    		[
    			21,
    			41
    		]
    	],
    	[
    		[
    			26903,
    			59440
    		],
    		[
    			-24,
    			-57
    		],
    		[
    			-14,
    			-132
    		],
    		[
    			29,
    			-216
    		],
    		[
    			-64,
    			-202
    		],
    		[
    			-30,
    			-237
    		],
    		[
    			-9,
    			-261
    		],
    		[
    			15,
    			-152
    		],
    		[
    			7,
    			-266
    		],
    		[
    			-43,
    			-58
    		],
    		[
    			-26,
    			-253
    		],
    		[
    			19,
    			-156
    		],
    		[
    			-56,
    			-151
    		],
    		[
    			12,
    			-159
    		],
    		[
    			43,
    			-97
    		]
    	],
    	[
    		[
    			50920,
    			80916
    		],
    		[
    			143,
    			162
    		],
    		[
    			244,
    			869
    		],
    		[
    			380,
    			248
    		],
    		[
    			231,
    			-17
    		]
    	],
    	[
    		[
    			58639,
    			91676
    		],
    		[
    			-473,
    			-237
    		],
    		[
    			-224,
    			-54
    		]
    	],
    	[
    		[
    			55734,
    			91409
    		],
    		[
    			-172,
    			-24
    		],
    		[
    			-41,
    			-389
    		],
    		[
    			-523,
    			95
    		],
    		[
    			-74,
    			-329
    		],
    		[
    			-267,
    			2
    		],
    		[
    			-183,
    			-421
    		],
    		[
    			-278,
    			-655
    		],
    		[
    			-431,
    			-831
    		],
    		[
    			101,
    			-202
    		],
    		[
    			-97,
    			-234
    		],
    		[
    			-275,
    			10
    		],
    		[
    			-180,
    			-554
    		],
    		[
    			17,
    			-784
    		],
    		[
    			177,
    			-300
    		],
    		[
    			-92,
    			-694
    		],
    		[
    			-231,
    			-405
    		],
    		[
    			-122,
    			-341
    		]
    	],
    	[
    		[
    			53063,
    			85353
    		],
    		[
    			-187,
    			363
    		],
    		[
    			-548,
    			-684
    		],
    		[
    			-371,
    			-138
    		],
    		[
    			-384,
    			301
    		],
    		[
    			-99,
    			635
    		],
    		[
    			-88,
    			1363
    		],
    		[
    			256,
    			381
    		],
    		[
    			733,
    			496
    		],
    		[
    			549,
    			609
    		],
    		[
    			508,
    			824
    		],
    		[
    			668,
    			1141
    		],
    		[
    			465,
    			444
    		],
    		[
    			763,
    			741
    		],
    		[
    			610,
    			259
    		],
    		[
    			457,
    			-31
    		],
    		[
    			423,
    			489
    		],
    		[
    			506,
    			-26
    		],
    		[
    			499,
    			118
    		],
    		[
    			869,
    			-433
    		],
    		[
    			-358,
    			-158
    		],
    		[
    			305,
    			-371
    		]
    	],
    	[
    		[
    			56867,
    			96577
    		],
    		[
    			-620,
    			-241
    		],
    		[
    			-490,
    			137
    		],
    		[
    			191,
    			152
    		],
    		[
    			-167,
    			189
    		],
    		[
    			575,
    			119
    		],
    		[
    			110,
    			-222
    		],
    		[
    			401,
    			-134
    		]
    	],
    	[
    		[
    			55069,
    			97669
    		],
    		[
    			915,
    			-440
    		],
    		[
    			-699,
    			-233
    		],
    		[
    			-155,
    			-435
    		],
    		[
    			-243,
    			-111
    		],
    		[
    			-132,
    			-490
    		],
    		[
    			-335,
    			-23
    		],
    		[
    			-598,
    			361
    		],
    		[
    			252,
    			210
    		],
    		[
    			-416,
    			170
    		],
    		[
    			-541,
    			499
    		],
    		[
    			-216,
    			463
    		],
    		[
    			757,
    			212
    		],
    		[
    			152,
    			-207
    		],
    		[
    			396,
    			8
    		],
    		[
    			105,
    			202
    		],
    		[
    			408,
    			20
    		],
    		[
    			350,
    			-206
    		]
    	],
    	[
    		[
    			57068,
    			98086
    		],
    		[
    			545,
    			-207
    		],
    		[
    			-412,
    			-318
    		],
    		[
    			-806,
    			-70
    		],
    		[
    			-819,
    			98
    		],
    		[
    			-50,
    			163
    		],
    		[
    			-398,
    			11
    		],
    		[
    			-304,
    			271
    		],
    		[
    			858,
    			165
    		],
    		[
    			403,
    			-142
    		],
    		[
    			281,
    			177
    		],
    		[
    			702,
    			-148
    		]
    	],
    	[
    		[
    			98060,
    			26404
    		],
    		[
    			63,
    			-244
    		],
    		[
    			198,
    			239
    		],
    		[
    			80,
    			-249
    		],
    		[
    			0,
    			-249
    		],
    		[
    			-103,
    			-274
    		],
    		[
    			-182,
    			-435
    		],
    		[
    			-142,
    			-238
    		],
    		[
    			103,
    			-284
    		],
    		[
    			-214,
    			-7
    		],
    		[
    			-238,
    			-223
    		],
    		[
    			-75,
    			-387
    		],
    		[
    			-157,
    			-597
    		],
    		[
    			-219,
    			-264
    		],
    		[
    			-138,
    			-169
    		],
    		[
    			-256,
    			13
    		],
    		[
    			-180,
    			194
    		],
    		[
    			-302,
    			42
    		],
    		[
    			-46,
    			217
    		],
    		[
    			149,
    			438
    		],
    		[
    			349,
    			583
    		],
    		[
    			179,
    			111
    		],
    		[
    			200,
    			225
    		],
    		[
    			238,
    			310
    		],
    		[
    			167,
    			306
    		],
    		[
    			123,
    			441
    		],
    		[
    			106,
    			149
    		],
    		[
    			41,
    			330
    		],
    		[
    			195,
    			273
    		],
    		[
    			61,
    			-251
    		]
    	],
    	[
    		[
    			98502,
    			29218
    		],
    		[
    			202,
    			-622
    		],
    		[
    			5,
    			403
    		],
    		[
    			126,
    			-161
    		],
    		[
    			41,
    			-447
    		],
    		[
    			224,
    			-192
    		],
    		[
    			188,
    			-48
    		],
    		[
    			158,
    			226
    		],
    		[
    			141,
    			-69
    		],
    		[
    			-67,
    			-524
    		],
    		[
    			-85,
    			-345
    		],
    		[
    			-212,
    			12
    		],
    		[
    			-74,
    			-179
    		],
    		[
    			26,
    			-254
    		],
    		[
    			-41,
    			-110
    		],
    		[
    			-105,
    			-319
    		],
    		[
    			-138,
    			-404
    		],
    		[
    			-214,
    			-236
    		],
    		[
    			-48,
    			155
    		],
    		[
    			-116,
    			85
    		],
    		[
    			160,
    			486
    		],
    		[
    			-91,
    			326
    		],
    		[
    			-299,
    			236
    		],
    		[
    			8,
    			214
    		],
    		[
    			201,
    			206
    		],
    		[
    			47,
    			455
    		],
    		[
    			-13,
    			382
    		],
    		[
    			-113,
    			396
    		],
    		[
    			8,
    			104
    		],
    		[
    			-133,
    			244
    		],
    		[
    			-218,
    			523
    		],
    		[
    			-117,
    			418
    		],
    		[
    			104,
    			46
    		],
    		[
    			151,
    			-328
    		],
    		[
    			216,
    			-153
    		],
    		[
    			78,
    			-526
    		]
    	],
    	[
    		[
    			64752,
    			60417
    		],
    		[
    			-91,
    			413
    		],
    		[
    			-217,
    			975
    		]
    	],
    	[
    		[
    			64444,
    			61805
    		],
    		[
    			833,
    			591
    		],
    		[
    			185,
    			1182
    		],
    		[
    			-127,
    			418
    		]
    	],
    	[
    		[
    			65665,
    			65306
    		],
    		[
    			125,
    			-404
    		],
    		[
    			155,
    			-214
    		],
    		[
    			203,
    			-78
    		],
    		[
    			165,
    			-107
    		],
    		[
    			125,
    			-339
    		],
    		[
    			75,
    			-196
    		],
    		[
    			100,
    			-75
    		],
    		[
    			-1,
    			-132
    		],
    		[
    			-101,
    			-352
    		],
    		[
    			-44,
    			-166
    		],
    		[
    			-117,
    			-189
    		],
    		[
    			-104,
    			-404
    		],
    		[
    			-126,
    			31
    		],
    		[
    			-58,
    			-141
    		],
    		[
    			-44,
    			-300
    		],
    		[
    			34,
    			-395
    		],
    		[
    			-26,
    			-72
    		],
    		[
    			-128,
    			2
    		],
    		[
    			-174,
    			-221
    		],
    		[
    			-27,
    			-288
    		],
    		[
    			-63,
    			-125
    		],
    		[
    			-173,
    			5
    		],
    		[
    			-109,
    			-149
    		],
    		[
    			1,
    			-238
    		],
    		[
    			-134,
    			-165
    		],
    		[
    			-153,
    			56
    		],
    		[
    			-186,
    			-199
    		],
    		[
    			-128,
    			-34
    		]
    	],
    	[
    		[
    			65575,
    			65974
    		],
    		[
    			80,
    			201
    		],
    		[
    			35,
    			-51
    		],
    		[
    			-26,
    			-244
    		],
    		[
    			-37,
    			-108
    		]
    	],
    	[
    		[
    			68937,
    			64577
    		],
    		[
    			-203,
    			150
    		],
    		[
    			-83,
    			424
    		],
    		[
    			-215,
    			450
    		],
    		[
    			-512,
    			-111
    		],
    		[
    			-451,
    			-11
    		],
    		[
    			-391,
    			-83
    		]
    	],
    	[
    		[
    			28366,
    			54848
    		],
    		[
    			-93,
    			170
    		],
    		[
    			-59,
    			319
    		],
    		[
    			68,
    			158
    		],
    		[
    			-70,
    			40
    		],
    		[
    			-52,
    			196
    		],
    		[
    			-138,
    			164
    		],
    		[
    			-122,
    			-38
    		],
    		[
    			-56,
    			-205
    		],
    		[
    			-112,
    			-149
    		],
    		[
    			-61,
    			-20
    		],
    		[
    			-27,
    			-123
    		],
    		[
    			132,
    			-321
    		],
    		[
    			-75,
    			-76
    		],
    		[
    			-40,
    			-87
    		],
    		[
    			-130,
    			-30
    		],
    		[
    			-48,
    			353
    		],
    		[
    			-36,
    			-101
    		],
    		[
    			-92,
    			35
    		],
    		[
    			-56,
    			238
    		],
    		[
    			-114,
    			39
    		],
    		[
    			-72,
    			69
    		],
    		[
    			-119,
    			-1
    		],
    		[
    			-8,
    			-128
    		],
    		[
    			-32,
    			89
    		]
    	],
    	[
    		[
    			27070,
    			56232
    		],
    		[
    			100,
    			-212
    		],
    		[
    			-6,
    			-126
    		],
    		[
    			111,
    			-26
    		],
    		[
    			26,
    			48
    		],
    		[
    			77,
    			-145
    		],
    		[
    			136,
    			42
    		],
    		[
    			119,
    			150
    		],
    		[
    			168,
    			119
    		],
    		[
    			95,
    			176
    		],
    		[
    			153,
    			-34
    		],
    		[
    			-10,
    			-58
    		],
    		[
    			155,
    			-21
    		],
    		[
    			124,
    			-102
    		],
    		[
    			90,
    			-177
    		],
    		[
    			105,
    			-164
    		]
    	],
    	[
    		[
    			30452,
    			39739
    		],
    		[
    			-279,
    			340
    		],
    		[
    			-24,
    			242
    		],
    		[
    			-551,
    			593
    		],
    		[
    			-498,
    			646
    		],
    		[
    			-214,
    			365
    		],
    		[
    			-115,
    			488
    		],
    		[
    			46,
    			170
    		],
    		[
    			-236,
    			775
    		],
    		[
    			-274,
    			1090
    		],
    		[
    			-262,
    			1177
    		],
    		[
    			-114,
    			269
    		],
    		[
    			-87,
    			435
    		],
    		[
    			-216,
    			386
    		],
    		[
    			-198,
    			239
    		],
    		[
    			90,
    			264
    		],
    		[
    			-134,
    			563
    		],
    		[
    			86,
    			414
    		],
    		[
    			221,
    			373
    		]
    	],
    	[
    		[
    			85104,
    			55551
    		],
    		[
    			28,
    			-392
    		],
    		[
    			16,
    			-332
    		],
    		[
    			-94,
    			-540
    		],
    		[
    			-102,
    			602
    		],
    		[
    			-130,
    			-300
    		],
    		[
    			89,
    			-435
    		],
    		[
    			-79,
    			-277
    		],
    		[
    			-327,
    			343
    		],
    		[
    			-78,
    			428
    		],
    		[
    			84,
    			280
    		],
    		[
    			-176,
    			280
    		],
    		[
    			-87,
    			-245
    		],
    		[
    			-131,
    			23
    		],
    		[
    			-205,
    			-330
    		],
    		[
    			-46,
    			173
    		],
    		[
    			109,
    			498
    		],
    		[
    			175,
    			166
    		],
    		[
    			151,
    			223
    		],
    		[
    			98,
    			-268
    		],
    		[
    			212,
    			162
    		],
    		[
    			45,
    			264
    		],
    		[
    			196,
    			15
    		],
    		[
    			-16,
    			457
    		],
    		[
    			225,
    			-280
    		],
    		[
    			23,
    			-297
    		],
    		[
    			20,
    			-218
    		]
    	],
    	[
    		[
    			84439,
    			56653
    		],
    		[
    			-100,
    			-195
    		],
    		[
    			-87,
    			-373
    		],
    		[
    			-87,
    			-175
    		],
    		[
    			-171,
    			409
    		],
    		[
    			57,
    			158
    		],
    		[
    			70,
    			165
    		],
    		[
    			30,
    			367
    		],
    		[
    			153,
    			35
    		],
    		[
    			-44,
    			-398
    		],
    		[
    			205,
    			570
    		],
    		[
    			-26,
    			-563
    		]
    	],
    	[
    		[
    			82917,
    			56084
    		],
    		[
    			-369,
    			-561
    		],
    		[
    			136,
    			414
    		],
    		[
    			200,
    			364
    		],
    		[
    			167,
    			409
    		],
    		[
    			146,
    			587
    		],
    		[
    			49,
    			-482
    		],
    		[
    			-183,
    			-325
    		],
    		[
    			-146,
    			-406
    		]
    	],
    	[
    		[
    			83856,
    			57606
    		],
    		[
    			166,
    			-183
    		],
    		[
    			177,
    			1
    		],
    		[
    			-5,
    			-247
    		],
    		[
    			-129,
    			-251
    		],
    		[
    			-176,
    			-178
    		],
    		[
    			-10,
    			275
    		],
    		[
    			20,
    			301
    		],
    		[
    			-43,
    			282
    		]
    	],
    	[
    		[
    			84861,
    			57766
    		],
    		[
    			78,
    			-660
    		],
    		[
    			-214,
    			157
    		],
    		[
    			5,
    			-199
    		],
    		[
    			68,
    			-364
    		],
    		[
    			-132,
    			-133
    		],
    		[
    			-11,
    			416
    		],
    		[
    			-84,
    			31
    		],
    		[
    			-43,
    			357
    		],
    		[
    			163,
    			-47
    		],
    		[
    			-4,
    			224
    		],
    		[
    			-169,
    			451
    		],
    		[
    			266,
    			-13
    		],
    		[
    			77,
    			-220
    		]
    	],
    	[
    		[
    			83757,
    			58301
    		],
    		[
    			-74,
    			-510
    		],
    		[
    			-119,
    			295
    		],
    		[
    			-142,
    			450
    		],
    		[
    			238,
    			-22
    		],
    		[
    			97,
    			-213
    		]
    	],
    	[
    		[
    			83700,
    			61512
    		],
    		[
    			171,
    			-168
    		],
    		[
    			85,
    			153
    		],
    		[
    			26,
    			-150
    		],
    		[
    			-46,
    			-245
    		],
    		[
    			95,
    			-423
    		],
    		[
    			-73,
    			-491
    		],
    		[
    			-164,
    			-196
    		],
    		[
    			-43,
    			-476
    		],
    		[
    			62,
    			-471
    		],
    		[
    			147,
    			-65
    		],
    		[
    			123,
    			70
    		],
    		[
    			347,
    			-328
    		],
    		[
    			-27,
    			-321
    		],
    		[
    			91,
    			-142
    		],
    		[
    			-29,
    			-272
    		],
    		[
    			-216,
    			290
    		],
    		[
    			-103,
    			310
    		],
    		[
    			-71,
    			-217
    		],
    		[
    			-177,
    			354
    		],
    		[
    			-253,
    			-87
    		],
    		[
    			-138,
    			130
    		],
    		[
    			14,
    			244
    		],
    		[
    			87,
    			151
    		],
    		[
    			-83,
    			136
    		],
    		[
    			-36,
    			-213
    		],
    		[
    			-137,
    			340
    		],
    		[
    			-41,
    			257
    		],
    		[
    			-11,
    			566
    		],
    		[
    			112,
    			-195
    		],
    		[
    			29,
    			925
    		],
    		[
    			90,
    			535
    		],
    		[
    			169,
    			-1
    		]
    	],
    	[
    		[
    			93299,
    			46550
    		],
    		[
    			-78,
    			-59
    		],
    		[
    			-120,
    			227
    		],
    		[
    			-122,
    			375
    		],
    		[
    			-59,
    			450
    		],
    		[
    			38,
    			57
    		],
    		[
    			30,
    			-175
    		],
    		[
    			84,
    			-134
    		],
    		[
    			135,
    			-375
    		],
    		[
    			131,
    			-200
    		],
    		[
    			-39,
    			-166
    		]
    	],
    	[
    		[
    			92217,
    			47343
    		],
    		[
    			-146,
    			-48
    		],
    		[
    			-44,
    			-166
    		],
    		[
    			-152,
    			-144
    		],
    		[
    			-142,
    			-138
    		],
    		[
    			-148,
    			1
    		],
    		[
    			-228,
    			171
    		],
    		[
    			-158,
    			165
    		],
    		[
    			23,
    			183
    		],
    		[
    			249,
    			-86
    		],
    		[
    			152,
    			46
    		],
    		[
    			42,
    			283
    		],
    		[
    			40,
    			15
    		],
    		[
    			27,
    			-314
    		],
    		[
    			158,
    			45
    		],
    		[
    			78,
    			202
    		],
    		[
    			155,
    			211
    		],
    		[
    			-30,
    			348
    		],
    		[
    			166,
    			11
    		],
    		[
    			56,
    			-97
    		],
    		[
    			-5,
    			-327
    		],
    		[
    			-93,
    			-361
    		]
    	],
    	[
    		[
    			89166,
    			49043
    		],
    		[
    			482,
    			-407
    		],
    		[
    			513,
    			-338
    		],
    		[
    			192,
    			-302
    		],
    		[
    			154,
    			-297
    		],
    		[
    			43,
    			-349
    		],
    		[
    			462,
    			-365
    		],
    		[
    			68,
    			-313
    		],
    		[
    			-256,
    			-64
    		],
    		[
    			62,
    			-393
    		],
    		[
    			248,
    			-388
    		],
    		[
    			180,
    			-627
    		],
    		[
    			159,
    			20
    		],
    		[
    			-11,
    			-262
    		],
    		[
    			215,
    			-100
    		],
    		[
    			-84,
    			-111
    		],
    		[
    			295,
    			-249
    		],
    		[
    			-30,
    			-171
    		],
    		[
    			-184,
    			-41
    		],
    		[
    			-69,
    			153
    		],
    		[
    			-238,
    			66
    		],
    		[
    			-281,
    			89
    		],
    		[
    			-216,
    			377
    		],
    		[
    			-158,
    			325
    		],
    		[
    			-144,
    			517
    		],
    		[
    			-362,
    			259
    		],
    		[
    			-235,
    			-169
    		],
    		[
    			-170,
    			-195
    		],
    		[
    			35,
    			-436
    		],
    		[
    			-218,
    			-203
    		],
    		[
    			-155,
    			99
    		],
    		[
    			-288,
    			25
    		]
    	],
    	[
    		[
    			92538,
    			47921
    		],
    		[
    			-87,
    			-157
    		],
    		[
    			-52,
    			348
    		],
    		[
    			-65,
    			229
    		],
    		[
    			-126,
    			193
    		],
    		[
    			-158,
    			252
    		],
    		[
    			-200,
    			174
    		],
    		[
    			77,
    			143
    		],
    		[
    			150,
    			-166
    		],
    		[
    			94,
    			-130
    		],
    		[
    			117,
    			-142
    		],
    		[
    			111,
    			-248
    		],
    		[
    			106,
    			-189
    		],
    		[
    			33,
    			-307
    		]
    	],
    	[
    		[
    			53922,
    			82340
    		],
    		[
    			189,
    			174
    		],
    		[
    			434,
    			273
    		],
    		[
    			350,
    			200
    		],
    		[
    			277,
    			-100
    		],
    		[
    			21,
    			-144
    		],
    		[
    			268,
    			-7
    		]
    	],
    	[
    		[
    			55461,
    			82736
    		],
    		[
    			342,
    			-67
    		],
    		[
    			511,
    			9
    		]
    	],
    	[
    		[
    			56535,
    			81053
    		],
    		[
    			139,
    			-515
    		],
    		[
    			-29,
    			-166
    		],
    		[
    			-138,
    			-69
    		],
    		[
    			-252,
    			-491
    		],
    		[
    			71,
    			-266
    		],
    		[
    			-60,
    			35
    		]
    	],
    	[
    		[
    			56266,
    			79581
    		],
    		[
    			-264,
    			227
    		],
    		[
    			-200,
    			-84
    		],
    		[
    			-131,
    			61
    		],
    		[
    			-165,
    			-127
    		],
    		[
    			-140,
    			210
    		],
    		[
    			-114,
    			-81
    		],
    		[
    			-16,
    			36
    		]
    	],
    	[
    		[
    			31588,
    			61519
    		],
    		[
    			142,
    			-52
    		],
    		[
    			50,
    			-118
    		],
    		[
    			-71,
    			-149
    		],
    		[
    			-209,
    			4
    		],
    		[
    			-163,
    			-21
    		],
    		[
    			-16,
    			253
    		],
    		[
    			40,
    			86
    		],
    		[
    			227,
    			-3
    		]
    	],
    	[
    		[
    			86288,
    			75628
    		],
    		[
    			39,
    			-104
    		]
    	],
    	[
    		[
    			86327,
    			75524
    		],
    		[
    			-106,
    			36
    		],
    		[
    			-120,
    			-200
    		],
    		[
    			-83,
    			-202
    		],
    		[
    			10,
    			-424
    		],
    		[
    			-143,
    			-130
    		],
    		[
    			-50,
    			-105
    		],
    		[
    			-104,
    			-174
    		],
    		[
    			-185,
    			-97
    		],
    		[
    			-121,
    			-159
    		],
    		[
    			-9,
    			-256
    		],
    		[
    			-32,
    			-65
    		],
    		[
    			111,
    			-96
    		],
    		[
    			157,
    			-259
    		]
    	],
    	[
    		[
    			85048,
    			72883
    		],
    		[
    			-135,
    			112
    		],
    		[
    			-34,
    			-111
    		],
    		[
    			-81,
    			-49
    		],
    		[
    			-10,
    			112
    		],
    		[
    			-72,
    			54
    		],
    		[
    			-75,
    			94
    		],
    		[
    			76,
    			260
    		],
    		[
    			66,
    			69
    		],
    		[
    			-25,
    			108
    		],
    		[
    			71,
    			319
    		],
    		[
    			-18,
    			96
    		],
    		[
    			-163,
    			65
    		],
    		[
    			-131,
    			158
    		]
    	],
    	[
    		[
    			47929,
    			72498
    		],
    		[
    			-112,
    			-153
    		],
    		[
    			-146,
    			83
    		],
    		[
    			-143,
    			-65
    		],
    		[
    			42,
    			462
    		],
    		[
    			-26,
    			363
    		],
    		[
    			-124,
    			55
    		],
    		[
    			-67,
    			224
    		],
    		[
    			22,
    			386
    		],
    		[
    			111,
    			215
    		],
    		[
    			20,
    			239
    		],
    		[
    			58,
    			355
    		],
    		[
    			-6,
    			250
    		],
    		[
    			-56,
    			212
    		],
    		[
    			-12,
    			200
    		]
    	],
    	[
    		[
    			64113,
    			65205
    		],
    		[
    			-18,
    			430
    		],
    		[
    			75,
    			310
    		],
    		[
    			76,
    			64
    		],
    		[
    			84,
    			-185
    		],
    		[
    			5,
    			-346
    		],
    		[
    			-61,
    			-348
    		]
    	],
    	[
    		[
    			64274,
    			65130
    		],
    		[
    			-77,
    			-42
    		],
    		[
    			-84,
    			117
    		]
    	],
    	[
    		[
    			56308,
    			78869
    		],
    		[
    			120,
    			127
    		],
    		[
    			172,
    			-65
    		],
    		[
    			178,
    			-3
    		],
    		[
    			129,
    			-144
    		],
    		[
    			95,
    			91
    		],
    		[
    			205,
    			56
    		],
    		[
    			69,
    			139
    		],
    		[
    			118,
    			0
    		]
    	],
    	[
    		[
    			57842,
    			77455
    		],
    		[
    			124,
    			-109
    		],
    		[
    			131,
    			95
    		],
    		[
    			126,
    			-101
    		]
    	],
    	[
    		[
    			58223,
    			77340
    		],
    		[
    			6,
    			-152
    		],
    		[
    			-135,
    			-128
    		],
    		[
    			-84,
    			56
    		],
    		[
    			-78,
    			-713
    		]
    	],
    	[
    		[
    			56293,
    			76715
    		],
    		[
    			-51,
    			103
    		],
    		[
    			65,
    			99
    		],
    		[
    			-69,
    			74
    		],
    		[
    			-87,
    			-133
    		],
    		[
    			-162,
    			172
    		],
    		[
    			-22,
    			244
    		],
    		[
    			-169,
    			139
    		],
    		[
    			-31,
    			188
    		],
    		[
    			-151,
    			232
    		]
    	],
    	[
    		[
    			89901,
    			80562
    		],
    		[
    			280,
    			-1046
    		],
    		[
    			-411,
    			195
    		],
    		[
    			-171,
    			-854
    		],
    		[
    			271,
    			-605
    		],
    		[
    			-8,
    			-413
    		],
    		[
    			-211,
    			356
    		],
    		[
    			-182,
    			-457
    		],
    		[
    			-51,
    			496
    		],
    		[
    			31,
    			575
    		],
    		[
    			-32,
    			638
    		],
    		[
    			64,
    			446
    		],
    		[
    			13,
    			790
    		],
    		[
    			-163,
    			581
    		],
    		[
    			24,
    			808
    		],
    		[
    			257,
    			271
    		],
    		[
    			-110,
    			274
    		],
    		[
    			123,
    			83
    		],
    		[
    			73,
    			-391
    		],
    		[
    			96,
    			-569
    		],
    		[
    			-7,
    			-581
    		],
    		[
    			114,
    			-597
    		]
    	],
    	[
    		[
    			55461,
    			82736
    		],
    		[
    			63,
    			260
    		],
    		[
    			383,
    			191
    		]
    	],
    	[
    		[
    			99999,
    			92429
    		],
    		[
    			-305,
    			-30
    		],
    		[
    			-49,
    			187
    		],
    		[
    			-99645,
    			247
    		],
    		[
    			36,
    			24
    		],
    		[
    			235,
    			-1
    		],
    		[
    			402,
    			-169
    		],
    		[
    			-24,
    			-81
    		],
    		[
    			-286,
    			-141
    		],
    		[
    			-363,
    			-36
    		],
    		[
    			99999,
    			0
    		]
    	],
    	[
    		[
    			89889,
    			93835
    		],
    		[
    			-421,
    			-4
    		],
    		[
    			-569,
    			66
    		],
    		[
    			-49,
    			31
    		],
    		[
    			263,
    			234
    		],
    		[
    			348,
    			54
    		],
    		[
    			394,
    			-226
    		],
    		[
    			34,
    			-155
    		]
    	],
    	[
    		[
    			91869,
    			94941
    		],
    		[
    			-321,
    			-234
    		],
    		[
    			-444,
    			53
    		],
    		[
    			-516,
    			233
    		],
    		[
    			66,
    			192
    		],
    		[
    			518,
    			-89
    		],
    		[
    			697,
    			-155
    		]
    	],
    	[
    		[
    			90301,
    			95224
    		],
    		[
    			-219,
    			-439
    		],
    		[
    			-1023,
    			16
    		],
    		[
    			-461,
    			-139
    		],
    		[
    			-550,
    			384
    		],
    		[
    			149,
    			406
    		],
    		[
    			366,
    			111
    		],
    		[
    			734,
    			-26
    		],
    		[
    			1004,
    			-313
    		]
    	],
    	[
    		[
    			65981,
    			92363
    		],
    		[
    			-164,
    			-52
    		],
    		[
    			-907,
    			77
    		],
    		[
    			-74,
    			262
    		],
    		[
    			-503,
    			158
    		],
    		[
    			-40,
    			320
    		],
    		[
    			284,
    			126
    		],
    		[
    			-10,
    			323
    		],
    		[
    			551,
    			503
    		],
    		[
    			-255,
    			73
    		],
    		[
    			665,
    			518
    		],
    		[
    			-75,
    			268
    		],
    		[
    			621,
    			312
    		],
    		[
    			917,
    			380
    		],
    		[
    			925,
    			110
    		],
    		[
    			475,
    			220
    		],
    		[
    			541,
    			76
    		],
    		[
    			193,
    			-233
    		],
    		[
    			-187,
    			-184
    		],
    		[
    			-984,
    			-293
    		],
    		[
    			-848,
    			-282
    		],
    		[
    			-863,
    			-562
    		],
    		[
    			-414,
    			-577
    		],
    		[
    			-435,
    			-568
    		],
    		[
    			56,
    			-491
    		],
    		[
    			531,
    			-484
    		]
    	],
    	[
    		[
    			63639,
    			77993
    		],
    		[
    			-127,
    			-350
    		],
    		[
    			-269,
    			-97
    		],
    		[
    			-276,
    			-610
    		],
    		[
    			252,
    			-561
    		],
    		[
    			-27,
    			-398
    		],
    		[
    			303,
    			-696
    		]
    	],
    	[
    		[
    			61098,
    			76242
    		],
    		[
    			-354,
    			499
    		],
    		[
    			-317,
    			223
    		],
    		[
    			-240,
    			347
    		],
    		[
    			202,
    			95
    		],
    		[
    			231,
    			494
    		],
    		[
    			-156,
    			234
    		],
    		[
    			410,
    			241
    		],
    		[
    			-8,
    			129
    		],
    		[
    			-249,
    			-95
    		]
    	],
    	[
    		[
    			60617,
    			78409
    		],
    		[
    			9,
    			262
    		],
    		[
    			143,
    			165
    		],
    		[
    			269,
    			43
    		],
    		[
    			44,
    			197
    		],
    		[
    			-62,
    			326
    		],
    		[
    			113,
    			310
    		],
    		[
    			-3,
    			173
    		],
    		[
    			-410,
    			192
    		],
    		[
    			-162,
    			-6
    		],
    		[
    			-172,
    			277
    		],
    		[
    			-213,
    			-94
    		],
    		[
    			-352,
    			208
    		],
    		[
    			6,
    			116
    		],
    		[
    			-99,
    			256
    		],
    		[
    			-222,
    			29
    		],
    		[
    			-23,
    			183
    		],
    		[
    			70,
    			120
    		],
    		[
    			-178,
    			334
    		],
    		[
    			-288,
    			-57
    		],
    		[
    			-84,
    			30
    		],
    		[
    			-70,
    			-134
    		],
    		[
    			-104,
    			23
    		]
    	],
    	[
    		[
    			57772,
    			85719
    		],
    		[
    			316,
    			327
    		],
    		[
    			-291,
    			280
    		]
    	],
    	[
    		[
    			58639,
    			91676
    		],
    		[
    			286,
    			206
    		],
    		[
    			456,
    			-358
    		],
    		[
    			761,
    			-140
    		],
    		[
    			1050,
    			-668
    		],
    		[
    			213,
    			-281
    		],
    		[
    			18,
    			-393
    		],
    		[
    			-308,
    			-311
    		],
    		[
    			-454,
    			-157
    		],
    		[
    			-1240,
    			449
    		],
    		[
    			-204,
    			-75
    		],
    		[
    			453,
    			-433
    		],
    		[
    			18,
    			-274
    		],
    		[
    			18,
    			-604
    		],
    		[
    			358,
    			-180
    		],
    		[
    			217,
    			-153
    		],
    		[
    			36,
    			286
    		],
    		[
    			-168,
    			254
    		],
    		[
    			177,
    			224
    		],
    		[
    			672,
    			-368
    		],
    		[
    			233,
    			144
    		],
    		[
    			-186,
    			433
    		],
    		[
    			647,
    			578
    		],
    		[
    			256,
    			-34
    		],
    		[
    			260,
    			-206
    		],
    		[
    			161,
    			406
    		],
    		[
    			-231,
    			352
    		],
    		[
    			136,
    			353
    		],
    		[
    			-204,
    			367
    		],
    		[
    			777,
    			-190
    		],
    		[
    			158,
    			-331
    		],
    		[
    			-351,
    			-73
    		],
    		[
    			1,
    			-328
    		],
    		[
    			219,
    			-203
    		],
    		[
    			429,
    			128
    		],
    		[
    			68,
    			377
    		],
    		[
    			580,
    			282
    		],
    		[
    			970,
    			507
    		],
    		[
    			209,
    			-29
    		],
    		[
    			-273,
    			-359
    		],
    		[
    			344,
    			-61
    		],
    		[
    			199,
    			202
    		],
    		[
    			521,
    			16
    		],
    		[
    			412,
    			245
    		],
    		[
    			317,
    			-356
    		],
    		[
    			315,
    			391
    		],
    		[
    			-291,
    			343
    		],
    		[
    			145,
    			195
    		],
    		[
    			820,
    			-179
    		],
    		[
    			385,
    			-185
    		],
    		[
    			1006,
    			-675
    		],
    		[
    			186,
    			309
    		],
    		[
    			-282,
    			313
    		],
    		[
    			-8,
    			125
    		],
    		[
    			-335,
    			58
    		],
    		[
    			92,
    			280
    		],
    		[
    			-149,
    			461
    		],
    		[
    			-8,
    			189
    		],
    		[
    			512,
    			535
    		],
    		[
    			183,
    			537
    		],
    		[
    			206,
    			116
    		],
    		[
    			736,
    			-156
    		],
    		[
    			57,
    			-328
    		],
    		[
    			-263,
    			-479
    		],
    		[
    			173,
    			-189
    		],
    		[
    			89,
    			-413
    		],
    		[
    			-63,
    			-809
    		],
    		[
    			307,
    			-362
    		],
    		[
    			-120,
    			-395
    		],
    		[
    			-544,
    			-839
    		],
    		[
    			318,
    			-87
    		],
    		[
    			110,
    			213
    		],
    		[
    			306,
    			151
    		],
    		[
    			74,
    			293
    		],
    		[
    			240,
    			281
    		],
    		[
    			-162,
    			336
    		],
    		[
    			130,
    			390
    		],
    		[
    			-304,
    			49
    		],
    		[
    			-67,
    			328
    		],
    		[
    			222,
    			593
    		],
    		[
    			-361,
    			482
    		],
    		[
    			497,
    			398
    		],
    		[
    			-64,
    			421
    		],
    		[
    			139,
    			13
    		],
    		[
    			145,
    			-328
    		],
    		[
    			-109,
    			-570
    		],
    		[
    			297,
    			-108
    		],
    		[
    			-127,
    			426
    		],
    		[
    			465,
    			233
    		],
    		[
    			577,
    			31
    		],
    		[
    			513,
    			-337
    		],
    		[
    			-247,
    			492
    		],
    		[
    			-28,
    			630
    		],
    		[
    			483,
    			119
    		],
    		[
    			669,
    			-26
    		],
    		[
    			602,
    			77
    		],
    		[
    			-226,
    			309
    		],
    		[
    			321,
    			388
    		],
    		[
    			319,
    			16
    		],
    		[
    			540,
    			293
    		],
    		[
    			734,
    			79
    		],
    		[
    			93,
    			162
    		],
    		[
    			729,
    			55
    		],
    		[
    			227,
    			-133
    		],
    		[
    			624,
    			314
    		],
    		[
    			510,
    			-10
    		],
    		[
    			77,
    			255
    		],
    		[
    			265,
    			252
    		],
    		[
    			656,
    			242
    		],
    		[
    			476,
    			-191
    		],
    		[
    			-378,
    			-146
    		],
    		[
    			629,
    			-90
    		],
    		[
    			75,
    			-292
    		],
    		[
    			254,
    			143
    		],
    		[
    			812,
    			-7
    		],
    		[
    			626,
    			-289
    		],
    		[
    			223,
    			-221
    		],
    		[
    			-69,
    			-307
    		],
    		[
    			-307,
    			-175
    		],
    		[
    			-730,
    			-328
    		],
    		[
    			-209,
    			-175
    		],
    		[
    			345,
    			-83
    		],
    		[
    			410,
    			-149
    		],
    		[
    			251,
    			112
    		],
    		[
    			141,
    			-379
    		],
    		[
    			122,
    			153
    		],
    		[
    			444,
    			93
    		],
    		[
    			892,
    			-97
    		],
    		[
    			67,
    			-276
    		],
    		[
    			1162,
    			-88
    		],
    		[
    			15,
    			451
    		],
    		[
    			590,
    			-104
    		],
    		[
    			443,
    			4
    		],
    		[
    			449,
    			-312
    		],
    		[
    			128,
    			-378
    		],
    		[
    			-165,
    			-247
    		],
    		[
    			349,
    			-465
    		],
    		[
    			437,
    			-240
    		],
    		[
    			268,
    			620
    		],
    		[
    			446,
    			-266
    		],
    		[
    			473,
    			159
    		],
    		[
    			538,
    			-182
    		],
    		[
    			204,
    			166
    		],
    		[
    			455,
    			-83
    		],
    		[
    			-201,
    			549
    		],
    		[
    			367,
    			256
    		],
    		[
    			2509,
    			-384
    		],
    		[
    			236,
    			-351
    		],
    		[
    			727,
    			-451
    		],
    		[
    			1122,
    			112
    		],
    		[
    			553,
    			-98
    		],
    		[
    			231,
    			-244
    		],
    		[
    			-33,
    			-432
    		],
    		[
    			342,
    			-168
    		],
    		[
    			372,
    			121
    		],
    		[
    			492,
    			15
    		],
    		[
    			525,
    			-116
    		],
    		[
    			526,
    			66
    		],
    		[
    			484,
    			-526
    		],
    		[
    			344,
    			189
    		],
    		[
    			-224,
    			378
    		],
    		[
    			123,
    			262
    		],
    		[
    			886,
    			-165
    		],
    		[
    			578,
    			36
    		],
    		[
    			799,
    			-282
    		],
    		[
    			-99610,
    			-258
    		],
    		[
    			681,
    			-451
    		],
    		[
    			728,
    			-588
    		],
    		[
    			-24,
    			-367
    		],
    		[
    			187,
    			-147
    		],
    		[
    			-64,
    			429
    		],
    		[
    			754,
    			-88
    		],
    		[
    			544,
    			-553
    		],
    		[
    			-276,
    			-257
    		],
    		[
    			-455,
    			-61
    		],
    		[
    			-7,
    			-578
    		],
    		[
    			-111,
    			-122
    		],
    		[
    			-260,
    			17
    		],
    		[
    			-212,
    			206
    		],
    		[
    			-369,
    			172
    		],
    		[
    			-62,
    			257
    		],
    		[
    			-283,
    			96
    		],
    		[
    			-315,
    			-76
    		],
    		[
    			-151,
    			207
    		],
    		[
    			60,
    			219
    		],
    		[
    			-333,
    			-140
    		],
    		[
    			126,
    			-278
    		],
    		[
    			-158,
    			-251
    		],
    		[
    			99997,
    			-3
    		],
    		[
    			-357,
    			-260
    		],
    		[
    			-360,
    			44
    		],
    		[
    			250,
    			-315
    		],
    		[
    			166,
    			-487
    		],
    		[
    			128,
    			-159
    		],
    		[
    			32,
    			-244
    		],
    		[
    			-71,
    			-157
    		],
    		[
    			-518,
    			129
    		],
    		[
    			-777,
    			-445
    		],
    		[
    			-247,
    			-69
    		],
    		[
    			-425,
    			-415
    		],
    		[
    			-403,
    			-362
    		],
    		[
    			-102,
    			-269
    		],
    		[
    			-397,
    			409
    		],
    		[
    			-724,
    			-464
    		],
    		[
    			-126,
    			219
    		],
    		[
    			-268,
    			-253
    		],
    		[
    			-371,
    			81
    		],
    		[
    			-90,
    			-388
    		],
    		[
    			-333,
    			-572
    		],
    		[
    			10,
    			-239
    		],
    		[
    			316,
    			-132
    		],
    		[
    			-37,
    			-860
    		],
    		[
    			-258,
    			-22
    		],
    		[
    			-119,
    			-494
    		],
    		[
    			116,
    			-255
    		],
    		[
    			-486,
    			-302
    		],
    		[
    			-96,
    			-674
    		],
    		[
    			-415,
    			-144
    		],
    		[
    			-83,
    			-600
    		],
    		[
    			-400,
    			-551
    		],
    		[
    			-103,
    			407
    		],
    		[
    			-119,
    			862
    		],
    		[
    			-155,
    			1313
    		],
    		[
    			134,
    			819
    		],
    		[
    			234,
    			353
    		],
    		[
    			14,
    			276
    		],
    		[
    			432,
    			132
    		],
    		[
    			496,
    			744
    		],
    		[
    			479,
    			608
    		],
    		[
    			499,
    			471
    		],
    		[
    			223,
    			833
    		],
    		[
    			-337,
    			-50
    		],
    		[
    			-167,
    			-487
    		],
    		[
    			-705,
    			-649
    		],
    		[
    			-227,
    			727
    		],
    		[
    			-717,
    			-201
    		],
    		[
    			-696,
    			-990
    		],
    		[
    			230,
    			-362
    		],
    		[
    			-620,
    			-154
    		],
    		[
    			-430,
    			-61
    		],
    		[
    			20,
    			427
    		],
    		[
    			-431,
    			90
    		],
    		[
    			-344,
    			-291
    		],
    		[
    			-850,
    			102
    		],
    		[
    			-914,
    			-175
    		],
    		[
    			-899,
    			-1153
    		],
    		[
    			-1065,
    			-1394
    		],
    		[
    			438,
    			-74
    		],
    		[
    			136,
    			-370
    		],
    		[
    			270,
    			-132
    		],
    		[
    			178,
    			295
    		],
    		[
    			305,
    			-38
    		],
    		[
    			401,
    			-650
    		],
    		[
    			9,
    			-503
    		],
    		[
    			-217,
    			-590
    		],
    		[
    			-23,
    			-705
    		],
    		[
    			-126,
    			-945
    		],
    		[
    			-418,
    			-855
    		],
    		[
    			-94,
    			-409
    		],
    		[
    			-377,
    			-688
    		],
    		[
    			-374,
    			-682
    		],
    		[
    			-179,
    			-349
    		],
    		[
    			-370,
    			-346
    		],
    		[
    			-175,
    			-8
    		],
    		[
    			-175,
    			287
    		],
    		[
    			-373,
    			-432
    		],
    		[
    			-43,
    			-197
    		]
    	],
    	[
    		[
    			79187,
    			96845
    		],
    		[
    			-1566,
    			-228
    		],
    		[
    			507,
    			776
    		],
    		[
    			229,
    			66
    		],
    		[
    			208,
    			-38
    		],
    		[
    			704,
    			-336
    		],
    		[
    			-82,
    			-240
    		]
    	],
    	[
    		[
    			64204,
    			98169
    		],
    		[
    			-373,
    			-78
    		],
    		[
    			-250,
    			-45
    		],
    		[
    			-39,
    			-97
    		],
    		[
    			-324,
    			-98
    		],
    		[
    			-301,
    			140
    		],
    		[
    			158,
    			185
    		],
    		[
    			-618,
    			18
    		],
    		[
    			542,
    			107
    		],
    		[
    			422,
    			8
    		],
    		[
    			57,
    			-160
    		],
    		[
    			159,
    			142
    		],
    		[
    			262,
    			97
    		],
    		[
    			412,
    			-129
    		],
    		[
    			-107,
    			-90
    		]
    	],
    	[
    		[
    			77760,
    			97184
    		],
    		[
    			-606,
    			-73
    		],
    		[
    			-773,
    			170
    		],
    		[
    			-462,
    			226
    		],
    		[
    			-213,
    			423
    		],
    		[
    			-379,
    			117
    		],
    		[
    			722,
    			404
    		],
    		[
    			600,
    			133
    		],
    		[
    			540,
    			-297
    		],
    		[
    			640,
    			-572
    		],
    		[
    			-69,
    			-531
    		]
    	],
    	[
    		[
    			58449,
    			49909
    		],
    		[
    			110,
    			-333
    		],
    		[
    			-16,
    			-348
    		],
    		[
    			-80,
    			-74
    		]
    	],
    	[
    		[
    			58216,
    			49787
    		],
    		[
    			67,
    			-60
    		],
    		[
    			166,
    			182
    		]
    	],
    	[
    		[
    			45260,
    			62987
    		],
    		[
    			12,
    			249
    		]
    	],
    	[
    		[
    			61883,
    			60238
    		],
    		[
    			-37,
    			252
    		],
    		[
    			-83,
    			178
    		],
    		[
    			-22,
    			236
    		],
    		[
    			-143,
    			212
    		],
    		[
    			-148,
    			495
    		],
    		[
    			-79,
    			482
    		],
    		[
    			-192,
    			406
    		],
    		[
    			-124,
    			97
    		],
    		[
    			-184,
    			563
    		],
    		[
    			-32,
    			411
    		],
    		[
    			12,
    			350
    		],
    		[
    			-159,
    			655
    		],
    		[
    			-130,
    			231
    		],
    		[
    			-150,
    			122
    		],
    		[
    			-92,
    			339
    		],
    		[
    			15,
    			133
    		],
    		[
    			-77,
    			306
    		],
    		[
    			-81,
    			132
    		],
    		[
    			-108,
    			440
    		],
    		[
    			-170,
    			476
    		],
    		[
    			-141,
    			406
    		],
    		[
    			-139,
    			-3
    		],
    		[
    			44,
    			325
    		],
    		[
    			12,
    			206
    		],
    		[
    			34,
    			236
    		]
    	],
    	[
    		[
    			63448,
    			67449
    		],
    		[
    			109,
    			-510
    		],
    		[
    			137,
    			-135
    		],
    		[
    			47,
    			-207
    		],
    		[
    			190,
    			-249
    		],
    		[
    			16,
    			-243
    		],
    		[
    			-27,
    			-197
    		],
    		[
    			35,
    			-199
    		],
    		[
    			80,
    			-165
    		],
    		[
    			37,
    			-194
    		],
    		[
    			41,
    			-145
    		]
    	],
    	[
    		[
    			64274,
    			65130
    		],
    		[
    			53,
    			-226
    		]
    	],
    	[
    		[
    			64444,
    			61805
    		],
    		[
    			-801,
    			-226
    		],
    		[
    			-259,
    			-266
    		],
    		[
    			-199,
    			-620
    		],
    		[
    			-130,
    			-99
    		],
    		[
    			-70,
    			197
    		],
    		[
    			-106,
    			-30
    		],
    		[
    			-269,
    			60
    		],
    		[
    			-50,
    			59
    		],
    		[
    			-321,
    			-14
    		],
    		[
    			-75,
    			-53
    		],
    		[
    			-114,
    			153
    		],
    		[
    			-74,
    			-290
    		],
    		[
    			28,
    			-249
    		],
    		[
    			-121,
    			-189
    		]
    	],
    	[
    		[
    			59434,
    			56171
    		],
    		[
    			-39,
    			12
    		],
    		[
    			5,
    			294
    		],
    		[
    			-33,
    			203
    		],
    		[
    			-143,
    			233
    		],
    		[
    			-34,
    			426
    		],
    		[
    			34,
    			436
    		],
    		[
    			-129,
    			41
    		],
    		[
    			-19,
    			-132
    		],
    		[
    			-167,
    			-30
    		],
    		[
    			67,
    			-173
    		],
    		[
    			23,
    			-355
    		],
    		[
    			-152,
    			-324
    		],
    		[
    			-138,
    			-426
    		],
    		[
    			-144,
    			-61
    		],
    		[
    			-233,
    			345
    		],
    		[
    			-105,
    			-122
    		],
    		[
    			-29,
    			-172
    		],
    		[
    			-143,
    			-112
    		],
    		[
    			-9,
    			-122
    		],
    		[
    			-277,
    			0
    		],
    		[
    			-38,
    			122
    		],
    		[
    			-200,
    			20
    		],
    		[
    			-100,
    			-101
    		],
    		[
    			-77,
    			51
    		],
    		[
    			-143,
    			344
    		],
    		[
    			-48,
    			163
    		],
    		[
    			-200,
    			-81
    		],
    		[
    			-76,
    			-274
    		],
    		[
    			-72,
    			-528
    		],
    		[
    			-95,
    			-111
    		],
    		[
    			-85,
    			-65
    		]
    	],
    	[
    		[
    			56635,
    			55672
    		],
    		[
    			-23,
    			28
    		]
    	],
    	[
    		[
    			56351,
    			57163
    		],
    		[
    			3,
    			143
    		],
    		[
    			-102,
    			174
    		],
    		[
    			-3,
    			343
    		],
    		[
    			-58,
    			228
    		],
    		[
    			-98,
    			-34
    		],
    		[
    			28,
    			217
    		],
    		[
    			72,
    			246
    		],
    		[
    			-32,
    			245
    		],
    		[
    			92,
    			181
    		],
    		[
    			-58,
    			138
    		],
    		[
    			73,
    			365
    		],
    		[
    			127,
    			435
    		],
    		[
    			240,
    			-41
    		],
    		[
    			-14,
    			2345
    		]
    	],
    	[
    		[
    			60240,
    			63578
    		],
    		[
    			90,
    			-580
    		],
    		[
    			-61,
    			-107
    		],
    		[
    			40,
    			-608
    		],
    		[
    			102,
    			-706
    		],
    		[
    			106,
    			-145
    		],
    		[
    			152,
    			-219
    		]
    	],
    	[
    		[
    			59433,
    			56242
    		],
    		[
    			1,
    			-71
    		]
    	],
    	[
    		[
    			59434,
    			56171
    		],
    		[
    			3,
    			-460
    		]
    	],
    	[
    		[
    			59445,
    			53091
    		],
    		[
    			-171,
    			-272
    		],
    		[
    			-195,
    			1
    		],
    		[
    			-224,
    			-138
    		],
    		[
    			-176,
    			132
    		],
    		[
    			-115,
    			-161
    		]
    	],
    	[
    		[
    			56824,
    			55442
    		],
    		[
    			-189,
    			230
    		]
    	],
    	[
    		[
    			45357,
    			58612
    		],
    		[
    			-115,
    			460
    		],
    		[
    			-138,
    			210
    		],
    		[
    			122,
    			112
    		],
    		[
    			134,
    			415
    		],
    		[
    			66,
    			304
    		]
    	],
    	[
    		[
    			45367,
    			57897
    		],
    		[
    			-46,
    			453
    		]
    	],
    	[
    		[
    			95032,
    			44386
    		],
    		[
    			78,
    			-203
    		],
    		[
    			-194,
    			4
    		],
    		[
    			-106,
    			363
    		],
    		[
    			166,
    			-142
    		],
    		[
    			56,
    			-22
    		]
    	],
    	[
    		[
    			94680,
    			44747
    		],
    		[
    			-108,
    			-14
    		],
    		[
    			-170,
    			60
    		],
    		[
    			-58,
    			91
    		],
    		[
    			17,
    			235
    		],
    		[
    			183,
    			-93
    		],
    		[
    			91,
    			-124
    		],
    		[
    			45,
    			-155
    		]
    	],
    	[
    		[
    			94910,
    			44908
    		],
    		[
    			-42,
    			-109
    		],
    		[
    			-206,
    			512
    		],
    		[
    			-57,
    			353
    		],
    		[
    			94,
    			0
    		],
    		[
    			100,
    			-473
    		],
    		[
    			111,
    			-283
    		]
    	],
    	[
    		[
    			94409,
    			45654
    		],
    		[
    			12,
    			-119
    		],
    		[
    			-218,
    			251
    		],
    		[
    			-152,
    			212
    		],
    		[
    			-104,
    			197
    		],
    		[
    			41,
    			60
    		],
    		[
    			128,
    			-142
    		],
    		[
    			228,
    			-272
    		],
    		[
    			65,
    			-187
    		]
    	],
    	[
    		[
    			93760,
    			46238
    		],
    		[
    			-56,
    			-33
    		],
    		[
    			-121,
    			134
    		],
    		[
    			-114,
    			243
    		],
    		[
    			14,
    			99
    		],
    		[
    			166,
    			-250
    		],
    		[
    			111,
    			-193
    		]
    	],
    	[
    		[
    			46822,
    			54589
    		],
    		[
    			-75,
    			44
    		],
    		[
    			-200,
    			238
    		],
    		[
    			-144,
    			316
    		],
    		[
    			-49,
    			216
    		],
    		[
    			-34,
    			437
    		]
    	],
    	[
    		[
    			25613,
    			58487
    		],
    		[
    			-31,
    			-139
    		],
    		[
    			-161,
    			9
    		],
    		[
    			-100,
    			57
    		],
    		[
    			-115,
    			117
    		],
    		[
    			-154,
    			37
    		],
    		[
    			-79,
    			127
    		]
    	],
    	[
    		[
    			61984,
    			57352
    		],
    		[
    			91,
    			-109
    		],
    		[
    			54,
    			-245
    		],
    		[
    			125,
    			-247
    		],
    		[
    			138,
    			-2
    		],
    		[
    			262,
    			151
    		],
    		[
    			302,
    			70
    		],
    		[
    			245,
    			184
    		],
    		[
    			138,
    			39
    		],
    		[
    			99,
    			108
    		],
    		[
    			158,
    			20
    		]
    	],
    	[
    		[
    			63596,
    			57321
    		],
    		[
    			-2,
    			-9
    		],
    		[
    			-1,
    			-244
    		],
    		[
    			0,
    			-596
    		],
    		[
    			0,
    			-308
    		],
    		[
    			-125,
    			-363
    		],
    		[
    			-194,
    			-493
    		]
    	],
    	[
    		[
    			63596,
    			57321
    		],
    		[
    			89,
    			12
    		],
    		[
    			128,
    			88
    		],
    		[
    			147,
    			59
    		],
    		[
    			132,
    			202
    		],
    		[
    			105,
    			2
    		],
    		[
    			6,
    			-163
    		],
    		[
    			-25,
    			-344
    		],
    		[
    			1,
    			-310
    		],
    		[
    			-59,
    			-214
    		],
    		[
    			-78,
    			-639
    		],
    		[
    			-134,
    			-659
    		],
    		[
    			-172,
    			-755
    		],
    		[
    			-238,
    			-866
    		],
    		[
    			-237,
    			-661
    		],
    		[
    			-327,
    			-806
    		],
    		[
    			-278,
    			-479
    		],
    		[
    			-415,
    			-586
    		],
    		[
    			-259,
    			-450
    		],
    		[
    			-304,
    			-715
    		],
    		[
    			-64,
    			-312
    		],
    		[
    			-63,
    			-140
    		]
    	],
    	[
    		[
    			34125,
    			54109
    		],
    		[
    			333,
    			-119
    		],
    		[
    			30,
    			107
    		],
    		[
    			225,
    			43
    		],
    		[
    			298,
    			-159
    		]
    	],
    	[
    		[
    			34889,
    			53069
    		],
    		[
    			109,
    			-351
    		],
    		[
    			-49,
    			-254
    		],
    		[
    			-24,
    			-270
    		],
    		[
    			-71,
    			-248
    		]
    	],
    	[
    		[
    			56266,
    			79581
    		],
    		[
    			-77,
    			-154
    		],
    		[
    			-55,
    			-238
    		]
    	],
    	[
    		[
    			53809,
    			77462
    		],
    		[
    			62,
    			54
    		]
    	],
    	[
    		[
    			56639,
    			89578
    		],
    		[
    			-478,
    			-167
    		],
    		[
    			-269,
    			-413
    		],
    		[
    			43,
    			-361
    		],
    		[
    			-441,
    			-475
    		],
    		[
    			-537,
    			-509
    		],
    		[
    			-202,
    			-832
    		],
    		[
    			198,
    			-416
    		],
    		[
    			265,
    			-328
    		],
    		[
    			-255,
    			-666
    		],
    		[
    			-289,
    			-138
    		],
    		[
    			-106,
    			-992
    		],
    		[
    			-157,
    			-554
    		],
    		[
    			-337,
    			57
    		],
    		[
    			-158,
    			-468
    		],
    		[
    			-321,
    			-27
    		],
    		[
    			-89,
    			558
    		],
    		[
    			-232,
    			671
    		],
    		[
    			-211,
    			835
    		]
    	],
    	[
    		[
    			58908,
    			34785
    		],
    		[
    			-56,
    			-263
    		],
    		[
    			-163,
    			-63
    		],
    		[
    			-166,
    			320
    		],
    		[
    			-2,
    			204
    		],
    		[
    			76,
    			222
    		],
    		[
    			26,
    			172
    		],
    		[
    			80,
    			42
    		],
    		[
    			140,
    			-108
    		]
    	],
    	[
    		[
    			59999,
    			71049
    		],
    		[
    			-26,
    			452
    		],
    		[
    			68,
    			243
    		]
    	],
    	[
    		[
    			60041,
    			71744
    		],
    		[
    			74,
    			129
    		],
    		[
    			75,
    			130
    		],
    		[
    			15,
    			329
    		],
    		[
    			91,
    			-115
    		],
    		[
    			306,
    			165
    		],
    		[
    			147,
    			-112
    		],
    		[
    			229,
    			2
    		],
    		[
    			320,
    			222
    		],
    		[
    			149,
    			-10
    		],
    		[
    			316,
    			92
    		]
    	],
    	[
    		[
    			50518,
    			54209
    		],
    		[
    			-224,
    			-126
    		]
    	],
    	[
    		[
    			78495,
    			57780
    		],
    		[
    			-249,
    			271
    		],
    		[
    			-238,
    			-11
    		],
    		[
    			41,
    			464
    		],
    		[
    			-245,
    			-3
    		],
    		[
    			-22,
    			-650
    		],
    		[
    			-150,
    			-863
    		],
    		[
    			-90,
    			-522
    		],
    		[
    			19,
    			-428
    		],
    		[
    			181,
    			-18
    		],
    		[
    			113,
    			-539
    		],
    		[
    			50,
    			-512
    		],
    		[
    			155,
    			-338
    		],
    		[
    			168,
    			-69
    		],
    		[
    			144,
    			-306
    		]
    	],
    	[
    		[
    			77801,
    			54399
    		],
    		[
    			-110,
    			227
    		],
    		[
    			-47,
    			292
    		],
    		[
    			-148,
    			334
    		],
    		[
    			-135,
    			280
    		],
    		[
    			-45,
    			-347
    		],
    		[
    			-53,
    			328
    		],
    		[
    			30,
    			369
    		],
    		[
    			82,
    			566
    		]
    	],
    	[
    		[
    			68841,
    			72526
    		],
    		[
    			156,
    			598
    		],
    		[
    			-60,
    			440
    		],
    		[
    			-204,
    			140
    		],
    		[
    			72,
    			261
    		],
    		[
    			232,
    			-28
    		],
    		[
    			132,
    			326
    		],
    		[
    			89,
    			380
    		],
    		[
    			371,
    			137
    		],
    		[
    			-58,
    			-274
    		],
    		[
    			40,
    			-164
    		],
    		[
    			114,
    			15
    		]
    	],
    	[
    		[
    			64978,
    			72558
    		],
    		[
    			-52,
    			417
    		],
    		[
    			40,
    			618
    		],
    		[
    			-216,
    			200
    		],
    		[
    			71,
    			405
    		],
    		[
    			-184,
    			34
    		],
    		[
    			61,
    			498
    		],
    		[
    			262,
    			-145
    		],
    		[
    			244,
    			189
    		],
    		[
    			-202,
    			355
    		],
    		[
    			-80,
    			338
    		],
    		[
    			-224,
    			-151
    		],
    		[
    			-28,
    			-433
    		],
    		[
    			-87,
    			383
    		]
    	],
    	[
    		[
    			65546,
    			74986
    		],
    		[
    			313,
    			8
    		],
    		[
    			-45,
    			297
    		],
    		[
    			237,
    			204
    		],
    		[
    			234,
    			343
    		],
    		[
    			374,
    			-312
    		],
    		[
    			30,
    			-471
    		],
    		[
    			106,
    			-121
    		],
    		[
    			301,
    			27
    		],
    		[
    			93,
    			-108
    		],
    		[
    			137,
    			-609
    		],
    		[
    			317,
    			-408
    		],
    		[
    			181,
    			-278
    		],
    		[
    			291,
    			-289
    		],
    		[
    			369,
    			-253
    		],
    		[
    			-7,
    			-362
    		]
    	],
    	[
    		[
    			84713,
    			45326
    		],
    		[
    			32,
    			139
    		],
    		[
    			239,
    			133
    		],
    		[
    			194,
    			20
    		],
    		[
    			87,
    			74
    		],
    		[
    			105,
    			-74
    		],
    		[
    			-102,
    			-160
    		],
    		[
    			-289,
    			-258
    		],
    		[
    			-233,
    			-170
    		]
    	],
    	[
    		[
    			32866,
    			56937
    		],
    		[
    			160,
    			77
    		],
    		[
    			58,
    			-21
    		],
    		[
    			-11,
    			-440
    		],
    		[
    			-232,
    			-65
    		],
    		[
    			-50,
    			53
    		],
    		[
    			81,
    			163
    		],
    		[
    			-6,
    			233
    		]
    	],
    	[
    		[
    			52339,
    			72408
    		],
    		[
    			302,
    			239
    		],
    		[
    			195,
    			-71
    		],
    		[
    			-9,
    			-299
    		],
    		[
    			236,
    			217
    		],
    		[
    			20,
    			-113
    		],
    		[
    			-139,
    			-290
    		],
    		[
    			-2,
    			-273
    		],
    		[
    			96,
    			-147
    		],
    		[
    			-36,
    			-511
    		],
    		[
    			-183,
    			-297
    		],
    		[
    			53,
    			-322
    		],
    		[
    			143,
    			-10
    		],
    		[
    			70,
    			-281
    		],
    		[
    			106,
    			-92
    		]
    	],
    	[
    		[
    			60041,
    			71744
    		],
    		[
    			-102,
    			268
    		],
    		[
    			105,
    			222
    		],
    		[
    			-169,
    			-51
    		],
    		[
    			-233,
    			136
    		],
    		[
    			-191,
    			-340
    		],
    		[
    			-421,
    			-66
    		],
    		[
    			-225,
    			317
    		],
    		[
    			-300,
    			20
    		],
    		[
    			-64,
    			-245
    		],
    		[
    			-192,
    			-70
    		],
    		[
    			-268,
    			314
    		],
    		[
    			-303,
    			-11
    		],
    		[
    			-165,
    			588
    		],
    		[
    			-203,
    			328
    		],
    		[
    			135,
    			459
    		],
    		[
    			-176,
    			283
    		],
    		[
    			308,
    			565
    		],
    		[
    			428,
    			23
    		],
    		[
    			117,
    			449
    		],
    		[
    			529,
    			-78
    		],
    		[
    			334,
    			383
    		],
    		[
    			324,
    			167
    		],
    		[
    			459,
    			13
    		],
    		[
    			485,
    			-417
    		],
    		[
    			399,
    			-228
    		],
    		[
    			323,
    			91
    		],
    		[
    			239,
    			-53
    		],
    		[
    			328,
    			309
    		]
    	],
    	[
    		[
    			57776,
    			75399
    		],
    		[
    			33,
    			-228
    		],
    		[
    			243,
    			-190
    		],
    		[
    			-51,
    			-145
    		],
    		[
    			-330,
    			-33
    		],
    		[
    			-118,
    			-182
    		],
    		[
    			-232,
    			-319
    		],
    		[
    			-87,
    			276
    		],
    		[
    			3,
    			121
    		]
    	],
    	[
    		[
    			83826,
    			64992
    		],
    		[
    			-167,
    			-947
    		],
    		[
    			-119,
    			-485
    		],
    		[
    			-146,
    			499
    		],
    		[
    			-32,
    			438
    		],
    		[
    			163,
    			581
    		],
    		[
    			223,
    			447
    		],
    		[
    			127,
    			-176
    		],
    		[
    			-49,
    			-357
    		]
    	],
    	[
    		[
    			60889,
    			47817
    		],
    		[
    			-128,
    			-728
    		],
    		[
    			16,
    			-335
    		],
    		[
    			178,
    			-216
    		],
    		[
    			8,
    			-153
    		],
    		[
    			-76,
    			-357
    		],
    		[
    			16,
    			-180
    		],
    		[
    			-18,
    			-282
    		],
    		[
    			97,
    			-370
    		],
    		[
    			115,
    			-583
    		],
    		[
    			101,
    			-129
    		]
    	],
    	[
    		[
    			59099,
    			45126
    		],
    		[
    			-157,
    			177
    		],
    		[
    			-177,
    			100
    		],
    		[
    			-111,
    			99
    		],
    		[
    			-116,
    			150
    		]
    	],
    	[
    		[
    			58388,
    			46397
    		],
    		[
    			-161,
    			331
    		],
    		[
    			-55,
    			342
    		]
    	],
    	[
    		[
    			58449,
    			49909
    		],
    		[
    			98,
    			71
    		],
    		[
    			304,
    			-7
    		],
    		[
    			566,
    			45
    		]
    	],
    	[
    		[
    			60617,
    			78409
    		],
    		[
    			-222,
    			-48
    		],
    		[
    			-185,
    			-191
    		],
    		[
    			-260,
    			-31
    		],
    		[
    			-239,
    			-220
    		],
    		[
    			16,
    			-368
    		],
    		[
    			136,
    			-142
    		],
    		[
    			284,
    			35
    		],
    		[
    			-55,
    			-210
    		],
    		[
    			-304,
    			-103
    		],
    		[
    			-377,
    			-342
    		],
    		[
    			-154,
    			121
    		],
    		[
    			61,
    			277
    		],
    		[
    			-304,
    			173
    		],
    		[
    			50,
    			113
    		],
    		[
    			265,
    			197
    		],
    		[
    			-80,
    			135
    		],
    		[
    			-432,
    			149
    		],
    		[
    			-19,
    			221
    		],
    		[
    			-257,
    			-73
    		],
    		[
    			-103,
    			-325
    		],
    		[
    			-215,
    			-437
    		]
    	],
    	[
    		[
    			35174,
    			30629
    		],
    		[
    			-121,
    			-372
    		],
    		[
    			-313,
    			-328
    		],
    		[
    			-205,
    			118
    		],
    		[
    			-151,
    			-63
    		],
    		[
    			-256,
    			253
    		],
    		[
    			-189,
    			-19
    		],
    		[
    			-169,
    			327
    		]
    	],
    	[
    		[
    			6794,
    			61855
    		],
    		[
    			-41,
    			-99
    		],
    		[
    			-69,
    			84
    		],
    		[
    			8,
    			165
    		],
    		[
    			-46,
    			216
    		],
    		[
    			14,
    			65
    		],
    		[
    			48,
    			97
    		],
    		[
    			-19,
    			116
    		],
    		[
    			16,
    			55
    		],
    		[
    			21,
    			-11
    		],
    		[
    			107,
    			-100
    		],
    		[
    			49,
    			-51
    		],
    		[
    			45,
    			-79
    		],
    		[
    			71,
    			-207
    		],
    		[
    			-7,
    			-33
    		],
    		[
    			-108,
    			-126
    		],
    		[
    			-89,
    			-92
    		]
    	],
    	[
    		[
    			6645,
    			62777
    		],
    		[
    			-94,
    			-43
    		],
    		[
    			-47,
    			125
    		],
    		[
    			-32,
    			48
    		],
    		[
    			-3,
    			37
    		],
    		[
    			27,
    			50
    		],
    		[
    			99,
    			-56
    		],
    		[
    			73,
    			-90
    		],
    		[
    			-23,
    			-71
    		]
    	],
    	[
    		[
    			6456,
    			63091
    		],
    		[
    			-9,
    			-63
    		],
    		[
    			-149,
    			17
    		],
    		[
    			21,
    			72
    		],
    		[
    			137,
    			-26
    		]
    	],
    	[
    		[
    			6207,
    			63177
    		],
    		[
    			-15,
    			-34
    		],
    		[
    			-19,
    			8
    		],
    		[
    			-97,
    			21
    		],
    		[
    			-35,
    			133
    		],
    		[
    			-11,
    			24
    		],
    		[
    			74,
    			82
    		],
    		[
    			23,
    			-38
    		],
    		[
    			80,
    			-196
    		]
    	],
    	[
    		[
    			5737,
    			63567
    		],
    		[
    			-33,
    			-58
    		],
    		[
    			-93,
    			107
    		],
    		[
    			14,
    			43
    		],
    		[
    			43,
    			58
    		],
    		[
    			64,
    			-12
    		],
    		[
    			5,
    			-138
    		]
    	],
    	[
    		[
    			31350,
    			77248
    		],
    		[
    			48,
    			-194
    		],
    		[
    			-296,
    			-286
    		],
    		[
    			-286,
    			-204
    		],
    		[
    			-293,
    			-175
    		],
    		[
    			-147,
    			-351
    		],
    		[
    			-47,
    			-133
    		],
    		[
    			-3,
    			-313
    		],
    		[
    			92,
    			-313
    		],
    		[
    			115,
    			-15
    		],
    		[
    			-29,
    			216
    		],
    		[
    			83,
    			-131
    		],
    		[
    			-22,
    			-169
    		],
    		[
    			-188,
    			-96
    		],
    		[
    			-133,
    			11
    		],
    		[
    			-205,
    			-103
    		],
    		[
    			-121,
    			-29
    		],
    		[
    			-162,
    			-29
    		],
    		[
    			-231,
    			-171
    		],
    		[
    			408,
    			111
    		],
    		[
    			82,
    			-112
    		],
    		[
    			-389,
    			-177
    		],
    		[
    			-177,
    			-1
    		],
    		[
    			8,
    			72
    		],
    		[
    			-84,
    			-164
    		],
    		[
    			82,
    			-27
    		],
    		[
    			-60,
    			-424
    		],
    		[
    			-203,
    			-455
    		],
    		[
    			-20,
    			152
    		],
    		[
    			-61,
    			30
    		],
    		[
    			-91,
    			148
    		],
    		[
    			57,
    			-318
    		],
    		[
    			69,
    			-105
    		],
    		[
    			5,
    			-223
    		],
    		[
    			-89,
    			-230
    		],
    		[
    			-157,
    			-472
    		],
    		[
    			-25,
    			24
    		],
    		[
    			86,
    			402
    		],
    		[
    			-142,
    			225
    		],
    		[
    			-33,
    			491
    		],
    		[
    			-53,
    			-255
    		],
    		[
    			59,
    			-375
    		],
    		[
    			-183,
    			93
    		],
    		[
    			191,
    			-191
    		],
    		[
    			12,
    			-562
    		],
    		[
    			79,
    			-41
    		],
    		[
    			29,
    			-204
    		],
    		[
    			39,
    			-591
    		],
    		[
    			-176,
    			-439
    		],
    		[
    			-288,
    			-175
    		],
    		[
    			-182,
    			-346
    		],
    		[
    			-139,
    			-38
    		],
    		[
    			-141,
    			-217
    		],
    		[
    			-39,
    			-199
    		],
    		[
    			-305,
    			-383
    		],
    		[
    			-157,
    			-281
    		],
    		[
    			-131,
    			-351
    		],
    		[
    			-43,
    			-419
    		],
    		[
    			50,
    			-411
    		],
    		[
    			92,
    			-505
    		],
    		[
    			124,
    			-418
    		],
    		[
    			1,
    			-256
    		],
    		[
    			132,
    			-685
    		],
    		[
    			-9,
    			-398
    		],
    		[
    			-12,
    			-230
    		],
    		[
    			-69,
    			-361
    		],
    		[
    			-83,
    			-75
    		],
    		[
    			-137,
    			72
    		],
    		[
    			-44,
    			259
    		],
    		[
    			-105,
    			136
    		],
    		[
    			-148,
    			508
    		],
    		[
    			-129,
    			452
    		],
    		[
    			-42,
    			231
    		],
    		[
    			57,
    			393
    		],
    		[
    			-77,
    			325
    		],
    		[
    			-217,
    			494
    		],
    		[
    			-108,
    			90
    		],
    		[
    			-281,
    			-268
    		],
    		[
    			-49,
    			30
    		],
    		[
    			-135,
    			275
    		],
    		[
    			-174,
    			147
    		],
    		[
    			-314,
    			-75
    		],
    		[
    			-247,
    			66
    		],
    		[
    			-212,
    			-41
    		],
    		[
    			-114,
    			-92
    		],
    		[
    			50,
    			-157
    		],
    		[
    			-5,
    			-240
    		],
    		[
    			59,
    			-117
    		],
    		[
    			-53,
    			-77
    		],
    		[
    			-103,
    			87
    		],
    		[
    			-104,
    			-112
    		],
    		[
    			-202,
    			18
    		],
    		[
    			-207,
    			312
    		],
    		[
    			-242,
    			-73
    		],
    		[
    			-202,
    			137
    		],
    		[
    			-173,
    			-42
    		],
    		[
    			-234,
    			-138
    		],
    		[
    			-253,
    			-438
    		],
    		[
    			-276,
    			-255
    		],
    		[
    			-152,
    			-282
    		],
    		[
    			-63,
    			-266
    		],
    		[
    			-3,
    			-407
    		],
    		[
    			14,
    			-284
    		],
    		[
    			52,
    			-201
    		]
    	],
    	[
    		[
    			17464,
    			69802
    		],
    		[
    			-46,
    			302
    		],
    		[
    			-180,
    			340
    		],
    		[
    			-130,
    			71
    		],
    		[
    			-30,
    			169
    		],
    		[
    			-156,
    			30
    		],
    		[
    			-100,
    			159
    		],
    		[
    			-258,
    			59
    		],
    		[
    			-71,
    			95
    		],
    		[
    			-33,
    			324
    		],
    		[
    			-270,
    			594
    		],
    		[
    			-231,
    			821
    		],
    		[
    			10,
    			137
    		],
    		[
    			-123,
    			195
    		],
    		[
    			-215,
    			495
    		],
    		[
    			-38,
    			482
    		],
    		[
    			-148,
    			323
    		],
    		[
    			61,
    			489
    		],
    		[
    			-10,
    			507
    		],
    		[
    			-89,
    			453
    		],
    		[
    			109,
    			557
    		],
    		[
    			34,
    			536
    		],
    		[
    			33,
    			536
    		],
    		[
    			-50,
    			792
    		],
    		[
    			-88,
    			506
    		],
    		[
    			-80,
    			274
    		],
    		[
    			33,
    			115
    		],
    		[
    			402,
    			-200
    		],
    		[
    			148,
    			-558
    		],
    		[
    			69,
    			156
    		],
    		[
    			-45,
    			484
    		],
    		[
    			-94,
    			485
    		]
    	],
    	[
    		[
    			7498,
    			84325
    		],
    		[
    			-277,
    			-225
    		],
    		[
    			-142,
    			152
    		],
    		[
    			-43,
    			277
    		],
    		[
    			252,
    			210
    		],
    		[
    			148,
    			90
    		],
    		[
    			185,
    			-40
    		],
    		[
    			117,
    			-183
    		],
    		[
    			-240,
    			-281
    		]
    	],
    	[
    		[
    			4006,
    			85976
    		],
    		[
    			-171,
    			-92
    		],
    		[
    			-182,
    			110
    		],
    		[
    			-168,
    			161
    		],
    		[
    			274,
    			101
    		],
    		[
    			220,
    			-54
    		],
    		[
    			27,
    			-226
    		]
    	],
    	[
    		[
    			2297,
    			88264
    		],
    		[
    			171,
    			-113
    		],
    		[
    			173,
    			61
    		],
    		[
    			225,
    			-156
    		],
    		[
    			276,
    			-79
    		],
    		[
    			-23,
    			-64
    		],
    		[
    			-211,
    			-125
    		],
    		[
    			-211,
    			128
    		],
    		[
    			-106,
    			107
    		],
    		[
    			-245,
    			-34
    		],
    		[
    			-66,
    			52
    		],
    		[
    			17,
    			223
    		]
    	],
    	[
    		[
    			13740,
    			82958
    		],
    		[
    			-153,
    			223
    		],
    		[
    			-245,
    			188
    		],
    		[
    			-78,
    			515
    		],
    		[
    			-358,
    			478
    		],
    		[
    			-150,
    			558
    		],
    		[
    			-267,
    			38
    		],
    		[
    			-441,
    			15
    		],
    		[
    			-326,
    			170
    		],
    		[
    			-574,
    			613
    		],
    		[
    			-266,
    			112
    		],
    		[
    			-486,
    			211
    		],
    		[
    			-385,
    			-51
    		],
    		[
    			-546,
    			272
    		],
    		[
    			-330,
    			252
    		],
    		[
    			-309,
    			-125
    		],
    		[
    			58,
    			-411
    		],
    		[
    			-154,
    			-38
    		],
    		[
    			-321,
    			-123
    		],
    		[
    			-245,
    			-199
    		],
    		[
    			-308,
    			-126
    		],
    		[
    			-39,
    			348
    		],
    		[
    			125,
    			580
    		],
    		[
    			295,
    			182
    		],
    		[
    			-76,
    			148
    		],
    		[
    			-354,
    			-329
    		],
    		[
    			-190,
    			-394
    		],
    		[
    			-400,
    			-420
    		],
    		[
    			203,
    			-287
    		],
    		[
    			-262,
    			-424
    		],
    		[
    			-299,
    			-248
    		],
    		[
    			-278,
    			-180
    		],
    		[
    			-69,
    			-261
    		],
    		[
    			-434,
    			-305
    		],
    		[
    			-87,
    			-278
    		],
    		[
    			-325,
    			-252
    		],
    		[
    			-191,
    			45
    		],
    		[
    			-259,
    			-165
    		],
    		[
    			-282,
    			-201
    		],
    		[
    			-231,
    			-197
    		],
    		[
    			-477,
    			-169
    		],
    		[
    			-43,
    			99
    		],
    		[
    			304,
    			276
    		],
    		[
    			271,
    			182
    		],
    		[
    			296,
    			324
    		],
    		[
    			345,
    			66
    		],
    		[
    			137,
    			243
    		],
    		[
    			385,
    			353
    		],
    		[
    			62,
    			119
    		],
    		[
    			205,
    			208
    		],
    		[
    			48,
    			448
    		],
    		[
    			141,
    			349
    		],
    		[
    			-320,
    			-179
    		],
    		[
    			-90,
    			102
    		],
    		[
    			-150,
    			-215
    		],
    		[
    			-181,
    			300
    		],
    		[
    			-75,
    			-212
    		],
    		[
    			-104,
    			294
    		],
    		[
    			-278,
    			-236
    		],
    		[
    			-170,
    			0
    		],
    		[
    			-24,
    			352
    		],
    		[
    			50,
    			216
    		],
    		[
    			-179,
    			211
    		],
    		[
    			-361,
    			-113
    		],
    		[
    			-235,
    			277
    		],
    		[
    			-190,
    			142
    		],
    		[
    			-1,
    			334
    		],
    		[
    			-214,
    			252
    		],
    		[
    			108,
    			340
    		],
    		[
    			226,
    			330
    		],
    		[
    			99,
    			303
    		],
    		[
    			225,
    			43
    		],
    		[
    			191,
    			-94
    		],
    		[
    			224,
    			285
    		],
    		[
    			201,
    			-51
    		],
    		[
    			212,
    			183
    		],
    		[
    			-52,
    			270
    		],
    		[
    			-155,
    			106
    		],
    		[
    			205,
    			228
    		],
    		[
    			-170,
    			-7
    		],
    		[
    			-295,
    			-128
    		],
    		[
    			-85,
    			-131
    		],
    		[
    			-219,
    			131
    		],
    		[
    			-392,
    			-67
    		],
    		[
    			-407,
    			142
    		],
    		[
    			-117,
    			238
    		],
    		[
    			-351,
    			343
    		],
    		[
    			390,
    			247
    		],
    		[
    			620,
    			289
    		],
    		[
    			228,
    			0
    		],
    		[
    			-38,
    			-296
    		],
    		[
    			586,
    			23
    		],
    		[
    			-225,
    			366
    		],
    		[
    			-342,
    			225
    		],
    		[
    			-197,
    			296
    		],
    		[
    			-267,
    			252
    		],
    		[
    			-381,
    			187
    		],
    		[
    			155,
    			309
    		],
    		[
    			493,
    			19
    		],
    		[
    			350,
    			270
    		],
    		[
    			66,
    			287
    		],
    		[
    			284,
    			281
    		],
    		[
    			271,
    			68
    		],
    		[
    			526,
    			262
    		],
    		[
    			256,
    			-40
    		],
    		[
    			427,
    			315
    		],
    		[
    			421,
    			-124
    		],
    		[
    			201,
    			-266
    		],
    		[
    			123,
    			114
    		],
    		[
    			469,
    			-35
    		],
    		[
    			-16,
    			-136
    		],
    		[
    			425,
    			-101
    		],
    		[
    			283,
    			59
    		],
    		[
    			585,
    			-186
    		],
    		[
    			534,
    			-56
    		],
    		[
    			214,
    			-77
    		],
    		[
    			370,
    			96
    		],
    		[
    			421,
    			-177
    		],
    		[
    			302,
    			-83
    		]
    	],
    	[
    		[
    			30185,
    			57537
    		],
    		[
    			-8,
    			-139
    		],
    		[
    			-163,
    			-69
    		],
    		[
    			91,
    			-268
    		],
    		[
    			-3,
    			-309
    		],
    		[
    			-123,
    			-344
    		],
    		[
    			105,
    			-468
    		],
    		[
    			120,
    			38
    		],
    		[
    			62,
    			427
    		],
    		[
    			-86,
    			208
    		],
    		[
    			-14,
    			447
    		],
    		[
    			346,
    			241
    		],
    		[
    			-38,
    			278
    		],
    		[
    			97,
    			186
    		],
    		[
    			100,
    			-415
    		],
    		[
    			195,
    			-9
    		],
    		[
    			180,
    			-330
    		],
    		[
    			11,
    			-195
    		],
    		[
    			249,
    			-6
    		],
    		[
    			297,
    			61
    		],
    		[
    			159,
    			-264
    		],
    		[
    			213,
    			-74
    		],
    		[
    			155,
    			185
    		],
    		[
    			4,
    			149
    		],
    		[
    			344,
    			35
    		],
    		[
    			333,
    			9
    		],
    		[
    			-236,
    			-175
    		],
    		[
    			95,
    			-279
    		],
    		[
    			222,
    			-44
    		],
    		[
    			210,
    			-291
    		],
    		[
    			45,
    			-473
    		],
    		[
    			144,
    			13
    		],
    		[
    			109,
    			-139
    		]
    	],
    	[
    		[
    			80013,
    			63313
    		],
    		[
    			-371,
    			-505
    		],
    		[
    			-231,
    			-558
    		],
    		[
    			-61,
    			-410
    		],
    		[
    			212,
    			-623
    		],
    		[
    			260,
    			-772
    		],
    		[
    			252,
    			-365
    		],
    		[
    			169,
    			-475
    		],
    		[
    			127,
    			-1093
    		],
    		[
    			-37,
    			-1039
    		],
    		[
    			-232,
    			-389
    		],
    		[
    			-318,
    			-381
    		],
    		[
    			-227,
    			-492
    		],
    		[
    			-346,
    			-550
    		],
    		[
    			-101,
    			378
    		],
    		[
    			78,
    			401
    		],
    		[
    			-206,
    			335
    		]
    	],
    	[
    		[
    			96623,
    			40851
    		],
    		[
    			-92,
    			-78
    		],
    		[
    			-93,
    			259
    		],
    		[
    			10,
    			158
    		],
    		[
    			175,
    			-339
    		]
    	],
    	[
    		[
    			96418,
    			41756
    		],
    		[
    			45,
    			-476
    		],
    		[
    			-75,
    			74
    		],
    		[
    			-58,
    			-32
    		],
    		[
    			-39,
    			163
    		],
    		[
    			-6,
    			453
    		],
    		[
    			133,
    			-182
    		]
    	],
    	[
    		[
    			64752,
    			60417
    		],
    		[
    			-201,
    			-158
    		],
    		[
    			-54,
    			-263
    		],
    		[
    			-6,
    			-201
    		],
    		[
    			-277,
    			-249
    		],
    		[
    			-444,
    			-276
    		],
    		[
    			-249,
    			-417
    		],
    		[
    			-122,
    			-33
    		],
    		[
    			-83,
    			35
    		],
    		[
    			-163,
    			-245
    		],
    		[
    			-177,
    			-114
    		],
    		[
    			-233,
    			-30
    		],
    		[
    			-70,
    			-34
    		],
    		[
    			-61,
    			-156
    		],
    		[
    			-73,
    			-43
    		],
    		[
    			-43,
    			-150
    		],
    		[
    			-137,
    			13
    		],
    		[
    			-89,
    			-80
    		],
    		[
    			-192,
    			30
    		],
    		[
    			-72,
    			345
    		],
    		[
    			8,
    			323
    		],
    		[
    			-46,
    			174
    		],
    		[
    			-54,
    			437
    		],
    		[
    			-80,
    			243
    		],
    		[
    			56,
    			29
    		],
    		[
    			-29,
    			270
    		],
    		[
    			34,
    			114
    		],
    		[
    			-12,
    			257
    		]
    	],
    	[
    		[
    			58175,
    			37528
    		],
    		[
    			113,
    			-7
    		],
    		[
    			134,
    			-100
    		],
    		[
    			94,
    			71
    		],
    		[
    			148,
    			-59
    		]
    	],
    	[
    		[
    			59119,
    			34780
    		],
    		[
    			-70,
    			-430
    		],
    		[
    			-32,
    			-491
    		],
    		[
    			-72,
    			-267
    		],
    		[
    			-190,
    			-298
    		],
    		[
    			-54,
    			-86
    		],
    		[
    			-118,
    			-300
    		],
    		[
    			-77,
    			-303
    		],
    		[
    			-158,
    			-424
    		],
    		[
    			-314,
    			-609
    		],
    		[
    			-196,
    			-355
    		],
    		[
    			-210,
    			-269
    		],
    		[
    			-290,
    			-229
    		],
    		[
    			-141,
    			-31
    		],
    		[
    			-36,
    			-164
    		],
    		[
    			-169,
    			88
    		],
    		[
    			-138,
    			-113
    		],
    		[
    			-301,
    			114
    		],
    		[
    			-168,
    			-72
    		],
    		[
    			-115,
    			31
    		],
    		[
    			-286,
    			-233
    		],
    		[
    			-238,
    			-94
    		],
    		[
    			-171,
    			-223
    		],
    		[
    			-127,
    			-14
    		],
    		[
    			-117,
    			210
    		],
    		[
    			-94,
    			11
    		],
    		[
    			-120,
    			264
    		],
    		[
    			-13,
    			-82
    		],
    		[
    			-37,
    			159
    		],
    		[
    			2,
    			346
    		],
    		[
    			-90,
    			396
    		],
    		[
    			89,
    			108
    		],
    		[
    			-7,
    			453
    		],
    		[
    			-182,
    			553
    		],
    		[
    			-139,
    			501
    		],
    		[
    			-1,
    			1
    		],
    		[
    			-199,
    			768
    		]
    	],
    	[
    		[
    			58409,
    			41417
    		],
    		[
    			-210,
    			-81
    		],
    		[
    			-159,
    			-235
    		],
    		[
    			-33,
    			-205
    		],
    		[
    			-100,
    			-46
    		],
    		[
    			-241,
    			-486
    		],
    		[
    			-154,
    			-383
    		],
    		[
    			-94,
    			-13
    		],
    		[
    			-90,
    			68
    		],
    		[
    			-311,
    			65
    		]
    	]
    ];
    var bbox = [
    	-180,
    	-85.60903777459767,
    	180,
    	83.64513000000001
    ];
    var transform = {
    	scale: [
    		0.0036000360003600037,
    		0.00169255860333201
    	],
    	translate: [
    		-180,
    		-85.60903777459767
    	]
    };
    var world = {
    	type: type,
    	objects: objects,
    	arcs: arcs,
    	bbox: bbox,
    	transform: transform
    };

    var countryCodes = [
    	{
    		name: "Afghanistan",
    		"alpha-2": "AF",
    		"country-code": "004"
    	},
    	{
    		name: "Åland Islands",
    		"alpha-2": "AX",
    		"country-code": "248"
    	},
    	{
    		name: "Albania",
    		"alpha-2": "AL",
    		"country-code": "008"
    	},
    	{
    		name: "Algeria",
    		"alpha-2": "DZ",
    		"country-code": "012"
    	},
    	{
    		name: "American Samoa",
    		"alpha-2": "AS",
    		"country-code": "016"
    	},
    	{
    		name: "Andorra",
    		"alpha-2": "AD",
    		"country-code": "020"
    	},
    	{
    		name: "Angola",
    		"alpha-2": "AO",
    		"country-code": "024"
    	},
    	{
    		name: "Anguilla",
    		"alpha-2": "AI",
    		"country-code": "660"
    	},
    	{
    		name: "Antarctica",
    		"alpha-2": "AQ",
    		"country-code": "010"
    	},
    	{
    		name: "Antigua and Barbuda",
    		"alpha-2": "AG",
    		"country-code": "028"
    	},
    	{
    		name: "Argentina",
    		"alpha-2": "AR",
    		"country-code": "032"
    	},
    	{
    		name: "Armenia",
    		"alpha-2": "AM",
    		"country-code": "051"
    	},
    	{
    		name: "Aruba",
    		"alpha-2": "AW",
    		"country-code": "533"
    	},
    	{
    		name: "Australia",
    		"alpha-2": "AU",
    		"country-code": "036"
    	},
    	{
    		name: "Austria",
    		"alpha-2": "AT",
    		"country-code": "040"
    	},
    	{
    		name: "Azerbaijan",
    		"alpha-2": "AZ",
    		"country-code": "031"
    	},
    	{
    		name: "Bahamas",
    		"alpha-2": "BS",
    		"country-code": "044"
    	},
    	{
    		name: "Bahrain",
    		"alpha-2": "BH",
    		"country-code": "048"
    	},
    	{
    		name: "Bangladesh",
    		"alpha-2": "BD",
    		"country-code": "050"
    	},
    	{
    		name: "Barbados",
    		"alpha-2": "BB",
    		"country-code": "052"
    	},
    	{
    		name: "Belarus",
    		"alpha-2": "BY",
    		"country-code": "112"
    	},
    	{
    		name: "Belgium",
    		"alpha-2": "BE",
    		"country-code": "056"
    	},
    	{
    		name: "Belize",
    		"alpha-2": "BZ",
    		"country-code": "084"
    	},
    	{
    		name: "Benin",
    		"alpha-2": "BJ",
    		"country-code": "204"
    	},
    	{
    		name: "Bermuda",
    		"alpha-2": "BM",
    		"country-code": "060"
    	},
    	{
    		name: "Bhutan",
    		"alpha-2": "BT",
    		"country-code": "064"
    	},
    	{
    		name: "Bolivia (Plurinational State of)",
    		"alpha-2": "BO",
    		"country-code": "068"
    	},
    	{
    		name: "Bonaire, Sint Eustatius and Saba",
    		"alpha-2": "BQ",
    		"country-code": "535"
    	},
    	{
    		name: "Bosnia and Herzegovina",
    		"alpha-2": "BA",
    		"country-code": "070"
    	},
    	{
    		name: "Botswana",
    		"alpha-2": "BW",
    		"country-code": "072"
    	},
    	{
    		name: "Bouvet Island",
    		"alpha-2": "BV",
    		"country-code": "074"
    	},
    	{
    		name: "Brazil",
    		"alpha-2": "BR",
    		"country-code": "076"
    	},
    	{
    		name: "British Indian Ocean Territory",
    		"alpha-2": "IO",
    		"country-code": "086"
    	},
    	{
    		name: "Brunei Darussalam",
    		"alpha-2": "BN",
    		"country-code": "096"
    	},
    	{
    		name: "Bulgaria",
    		"alpha-2": "BG",
    		"country-code": "100"
    	},
    	{
    		name: "Burkina Faso",
    		"alpha-2": "BF",
    		"country-code": "854"
    	},
    	{
    		name: "Burundi",
    		"alpha-2": "BI",
    		"country-code": "108"
    	},
    	{
    		name: "Cabo Verde",
    		"alpha-2": "CV",
    		"country-code": "132"
    	},
    	{
    		name: "Cambodia",
    		"alpha-2": "KH",
    		"country-code": "116"
    	},
    	{
    		name: "Cameroon",
    		"alpha-2": "CM",
    		"country-code": "120"
    	},
    	{
    		name: "Canada",
    		"alpha-2": "CA",
    		"country-code": "124"
    	},
    	{
    		name: "Cayman Islands",
    		"alpha-2": "KY",
    		"country-code": "136"
    	},
    	{
    		name: "Central African Republic",
    		"alpha-2": "CF",
    		"country-code": "140"
    	},
    	{
    		name: "Chad",
    		"alpha-2": "TD",
    		"country-code": "148"
    	},
    	{
    		name: "Chile",
    		"alpha-2": "CL",
    		"country-code": "152"
    	},
    	{
    		name: "China",
    		"alpha-2": "CN",
    		"country-code": "156"
    	},
    	{
    		name: "Christmas Island",
    		"alpha-2": "CX",
    		"country-code": "162"
    	},
    	{
    		name: "Cocos (Keeling) Islands",
    		"alpha-2": "CC",
    		"country-code": "166"
    	},
    	{
    		name: "Colombia",
    		"alpha-2": "CO",
    		"country-code": "170"
    	},
    	{
    		name: "Comoros",
    		"alpha-2": "KM",
    		"country-code": "174"
    	},
    	{
    		name: "Congo",
    		"alpha-2": "CG",
    		"country-code": "178"
    	},
    	{
    		name: "Congo, Democratic Republic of the",
    		"alpha-2": "CD",
    		"country-code": "180"
    	},
    	{
    		name: "Cook Islands",
    		"alpha-2": "CK",
    		"country-code": "184"
    	},
    	{
    		name: "Costa Rica",
    		"alpha-2": "CR",
    		"country-code": "188"
    	},
    	{
    		name: "Côte d'Ivoire",
    		"alpha-2": "CI",
    		"country-code": "384"
    	},
    	{
    		name: "Croatia",
    		"alpha-2": "HR",
    		"country-code": "191"
    	},
    	{
    		name: "Cuba",
    		"alpha-2": "CU",
    		"country-code": "192"
    	},
    	{
    		name: "Curaçao",
    		"alpha-2": "CW",
    		"country-code": "531"
    	},
    	{
    		name: "Cyprus",
    		"alpha-2": "CY",
    		"country-code": "196"
    	},
    	{
    		name: "Czechia",
    		"alpha-2": "CZ",
    		"country-code": "203"
    	},
    	{
    		name: "Denmark",
    		"alpha-2": "DK",
    		"country-code": "208"
    	},
    	{
    		name: "Djibouti",
    		"alpha-2": "DJ",
    		"country-code": "262"
    	},
    	{
    		name: "Dominica",
    		"alpha-2": "DM",
    		"country-code": "212"
    	},
    	{
    		name: "Dominican Republic",
    		"alpha-2": "DO",
    		"country-code": "214"
    	},
    	{
    		name: "Ecuador",
    		"alpha-2": "EC",
    		"country-code": "218"
    	},
    	{
    		name: "Egypt",
    		"alpha-2": "EG",
    		"country-code": "818"
    	},
    	{
    		name: "El Salvador",
    		"alpha-2": "SV",
    		"country-code": "222"
    	},
    	{
    		name: "Equatorial Guinea",
    		"alpha-2": "GQ",
    		"country-code": "226"
    	},
    	{
    		name: "Eritrea",
    		"alpha-2": "ER",
    		"country-code": "232"
    	},
    	{
    		name: "Estonia",
    		"alpha-2": "EE",
    		"country-code": "233"
    	},
    	{
    		name: "Eswatini",
    		"alpha-2": "SZ",
    		"country-code": "748"
    	},
    	{
    		name: "Ethiopia",
    		"alpha-2": "ET",
    		"country-code": "231"
    	},
    	{
    		name: "Falkland Islands (Malvinas)",
    		"alpha-2": "FK",
    		"country-code": "238"
    	},
    	{
    		name: "Faroe Islands",
    		"alpha-2": "FO",
    		"country-code": "234"
    	},
    	{
    		name: "Fiji",
    		"alpha-2": "FJ",
    		"country-code": "242"
    	},
    	{
    		name: "Finland",
    		"alpha-2": "FI",
    		"country-code": "246"
    	},
    	{
    		name: "France",
    		"alpha-2": "FR",
    		"country-code": "250"
    	},
    	{
    		name: "French Guiana",
    		"alpha-2": "GF",
    		"country-code": "254"
    	},
    	{
    		name: "French Polynesia",
    		"alpha-2": "PF",
    		"country-code": "258"
    	},
    	{
    		name: "French Southern Territories",
    		"alpha-2": "TF",
    		"country-code": "260"
    	},
    	{
    		name: "Gabon",
    		"alpha-2": "GA",
    		"country-code": "266"
    	},
    	{
    		name: "Gambia",
    		"alpha-2": "GM",
    		"country-code": "270"
    	},
    	{
    		name: "Georgia",
    		"alpha-2": "GE",
    		"country-code": "268"
    	},
    	{
    		name: "Germany",
    		"alpha-2": "DE",
    		"country-code": "276"
    	},
    	{
    		name: "Ghana",
    		"alpha-2": "GH",
    		"country-code": "288"
    	},
    	{
    		name: "Gibraltar",
    		"alpha-2": "GI",
    		"country-code": "292"
    	},
    	{
    		name: "Greece",
    		"alpha-2": "GR",
    		"country-code": "300"
    	},
    	{
    		name: "Greenland",
    		"alpha-2": "GL",
    		"country-code": "304"
    	},
    	{
    		name: "Grenada",
    		"alpha-2": "GD",
    		"country-code": "308"
    	},
    	{
    		name: "Guadeloupe",
    		"alpha-2": "GP",
    		"country-code": "312"
    	},
    	{
    		name: "Guam",
    		"alpha-2": "GU",
    		"country-code": "316"
    	},
    	{
    		name: "Guatemala",
    		"alpha-2": "GT",
    		"country-code": "320"
    	},
    	{
    		name: "Guernsey",
    		"alpha-2": "GG",
    		"country-code": "831"
    	},
    	{
    		name: "Guinea",
    		"alpha-2": "GN",
    		"country-code": "324"
    	},
    	{
    		name: "Guinea-Bissau",
    		"alpha-2": "GW",
    		"country-code": "624"
    	},
    	{
    		name: "Guyana",
    		"alpha-2": "GY",
    		"country-code": "328"
    	},
    	{
    		name: "Haiti",
    		"alpha-2": "HT",
    		"country-code": "332"
    	},
    	{
    		name: "Heard Island and McDonald Islands",
    		"alpha-2": "HM",
    		"country-code": "334"
    	},
    	{
    		name: "Holy See",
    		"alpha-2": "VA",
    		"country-code": "336"
    	},
    	{
    		name: "Honduras",
    		"alpha-2": "HN",
    		"country-code": "340"
    	},
    	{
    		name: "Hong Kong",
    		"alpha-2": "HK",
    		"country-code": "344"
    	},
    	{
    		name: "Hungary",
    		"alpha-2": "HU",
    		"country-code": "348"
    	},
    	{
    		name: "Iceland",
    		"alpha-2": "IS",
    		"country-code": "352"
    	},
    	{
    		name: "India",
    		"alpha-2": "IN",
    		"country-code": "356"
    	},
    	{
    		name: "Indonesia",
    		"alpha-2": "ID",
    		"country-code": "360"
    	},
    	{
    		name: "Iran",
    		"alpha-2": "IR",
    		"country-code": "364"
    	},
    	{
    		name: "Iraq",
    		"alpha-2": "IQ",
    		"country-code": "368"
    	},
    	{
    		name: "Ireland",
    		"alpha-2": "IE",
    		"country-code": "372"
    	},
    	{
    		name: "Isle of Man",
    		"alpha-2": "IM",
    		"country-code": "833"
    	},
    	{
    		name: "Israel",
    		"alpha-2": "IL",
    		"country-code": "376"
    	},
    	{
    		name: "Italy",
    		"alpha-2": "IT",
    		"country-code": "380"
    	},
    	{
    		name: "Jamaica",
    		"alpha-2": "JM",
    		"country-code": "388"
    	},
    	{
    		name: "Japan",
    		"alpha-2": "JP",
    		"country-code": "392"
    	},
    	{
    		name: "Jersey",
    		"alpha-2": "JE",
    		"country-code": "832"
    	},
    	{
    		name: "Jordan",
    		"alpha-2": "JO",
    		"country-code": "400"
    	},
    	{
    		name: "Kazakhstan",
    		"alpha-2": "KZ",
    		"country-code": "398"
    	},
    	{
    		name: "Kenya",
    		"alpha-2": "KE",
    		"country-code": "404"
    	},
    	{
    		name: "Kiribati",
    		"alpha-2": "KI",
    		"country-code": "296"
    	},
    	{
    		name: "Korea (Democratic People's Republic of)",
    		"alpha-2": "KP",
    		"country-code": "408"
    	},
    	{
    		name: "Korea, Republic of",
    		"alpha-2": "KR",
    		"country-code": "410"
    	},
    	{
    		name: "Kuwait",
    		"alpha-2": "KW",
    		"country-code": "414"
    	},
    	{
    		name: "Kyrgyzstan",
    		"alpha-2": "KG",
    		"country-code": "417"
    	},
    	{
    		name: "Lao People's Democratic Republic",
    		"alpha-2": "LA",
    		"country-code": "418"
    	},
    	{
    		name: "Latvia",
    		"alpha-2": "LV",
    		"country-code": "428"
    	},
    	{
    		name: "Lebanon",
    		"alpha-2": "LB",
    		"country-code": "422"
    	},
    	{
    		name: "Lesotho",
    		"alpha-2": "LS",
    		"country-code": "426"
    	},
    	{
    		name: "Liberia",
    		"alpha-2": "LR",
    		"country-code": "430"
    	},
    	{
    		name: "Libya",
    		"alpha-2": "LY",
    		"country-code": "434"
    	},
    	{
    		name: "Liechtenstein",
    		"alpha-2": "LI",
    		"country-code": "438"
    	},
    	{
    		name: "Lithuania",
    		"alpha-2": "LT",
    		"country-code": "440"
    	},
    	{
    		name: "Luxembourg",
    		"alpha-2": "LU",
    		"country-code": "442"
    	},
    	{
    		name: "Macao",
    		"alpha-2": "MO",
    		"country-code": "446"
    	},
    	{
    		name: "Madagascar",
    		"alpha-2": "MG",
    		"country-code": "450"
    	},
    	{
    		name: "Malawi",
    		"alpha-2": "MW",
    		"country-code": "454"
    	},
    	{
    		name: "Malaysia",
    		"alpha-2": "MY",
    		"country-code": "458"
    	},
    	{
    		name: "Maldives",
    		"alpha-2": "MV",
    		"country-code": "462"
    	},
    	{
    		name: "Mali",
    		"alpha-2": "ML",
    		"country-code": "466"
    	},
    	{
    		name: "Malta",
    		"alpha-2": "MT",
    		"country-code": "470"
    	},
    	{
    		name: "Marshall Islands",
    		"alpha-2": "MH",
    		"country-code": "584"
    	},
    	{
    		name: "Martinique",
    		"alpha-2": "MQ",
    		"country-code": "474"
    	},
    	{
    		name: "Mauritania",
    		"alpha-2": "MR",
    		"country-code": "478"
    	},
    	{
    		name: "Mauritius",
    		"alpha-2": "MU",
    		"country-code": "480"
    	},
    	{
    		name: "Mayotte",
    		"alpha-2": "YT",
    		"country-code": "175"
    	},
    	{
    		name: "Mexico",
    		"alpha-2": "MX",
    		"country-code": "484"
    	},
    	{
    		name: "Micronesia (Federated States of)",
    		"alpha-2": "FM",
    		"country-code": "583"
    	},
    	{
    		name: "Moldova, Republic of",
    		"alpha-2": "MD",
    		"country-code": "498"
    	},
    	{
    		name: "Monaco",
    		"alpha-2": "MC",
    		"country-code": "492"
    	},
    	{
    		name: "Mongolia",
    		"alpha-2": "MN",
    		"country-code": "496"
    	},
    	{
    		name: "Montenegro",
    		"alpha-2": "ME",
    		"country-code": "499"
    	},
    	{
    		name: "Montserrat",
    		"alpha-2": "MS",
    		"country-code": "500"
    	},
    	{
    		name: "Morocco",
    		"alpha-2": "MA",
    		"country-code": "504"
    	},
    	{
    		name: "Mozambique",
    		"alpha-2": "MZ",
    		"country-code": "508"
    	},
    	{
    		name: "Myanmar",
    		"alpha-2": "MM",
    		"country-code": "104"
    	},
    	{
    		name: "Namibia",
    		"alpha-2": "NA",
    		"country-code": "516"
    	},
    	{
    		name: "Nauru",
    		"alpha-2": "NR",
    		"country-code": "520"
    	},
    	{
    		name: "Nepal",
    		"alpha-2": "NP",
    		"country-code": "524"
    	},
    	{
    		name: "Netherlands",
    		"alpha-2": "NL",
    		"country-code": "528"
    	},
    	{
    		name: "New Caledonia",
    		"alpha-2": "NC",
    		"country-code": "540"
    	},
    	{
    		name: "New Zealand",
    		"alpha-2": "NZ",
    		"country-code": "554"
    	},
    	{
    		name: "Nicaragua",
    		"alpha-2": "NI",
    		"country-code": "558"
    	},
    	{
    		name: "Niger",
    		"alpha-2": "NE",
    		"country-code": "562"
    	},
    	{
    		name: "Nigeria",
    		"alpha-2": "NG",
    		"country-code": "566"
    	},
    	{
    		name: "Niue",
    		"alpha-2": "NU",
    		"country-code": "570"
    	},
    	{
    		name: "Norfolk Island",
    		"alpha-2": "NF",
    		"country-code": "574"
    	},
    	{
    		name: "North Macedonia",
    		"alpha-2": "MK",
    		"country-code": "807"
    	},
    	{
    		name: "Northern Mariana Islands",
    		"alpha-2": "MP",
    		"country-code": "580"
    	},
    	{
    		name: "Norway",
    		"alpha-2": "NO",
    		"country-code": "578"
    	},
    	{
    		name: "Oman",
    		"alpha-2": "OM",
    		"country-code": "512"
    	},
    	{
    		name: "Pakistan",
    		"alpha-2": "PK",
    		"country-code": "586"
    	},
    	{
    		name: "Palau",
    		"alpha-2": "PW",
    		"country-code": "585"
    	},
    	{
    		name: "Palestine",
    		"alpha-2": "PS",
    		"country-code": "275"
    	},
    	{
    		name: "Panama",
    		"alpha-2": "PA",
    		"country-code": "591"
    	},
    	{
    		name: "Papua New Guinea",
    		"alpha-2": "PG",
    		"country-code": "598"
    	},
    	{
    		name: "Paraguay",
    		"alpha-2": "PY",
    		"country-code": "600"
    	},
    	{
    		name: "Peru",
    		"alpha-2": "PE",
    		"country-code": "604"
    	},
    	{
    		name: "Philippines",
    		"alpha-2": "PH",
    		"country-code": "608"
    	},
    	{
    		name: "Pitcairn",
    		"alpha-2": "PN",
    		"country-code": "612"
    	},
    	{
    		name: "Poland",
    		"alpha-2": "PL",
    		"country-code": "616"
    	},
    	{
    		name: "Portugal",
    		"alpha-2": "PT",
    		"country-code": "620"
    	},
    	{
    		name: "Puerto Rico",
    		"alpha-2": "PR",
    		"country-code": "630"
    	},
    	{
    		name: "Qatar",
    		"alpha-2": "QA",
    		"country-code": "634"
    	},
    	{
    		name: "Réunion",
    		"alpha-2": "RE",
    		"country-code": "638"
    	},
    	{
    		name: "Romania",
    		"alpha-2": "RO",
    		"country-code": "642"
    	},
    	{
    		name: "Russia",
    		"alpha-2": "RU",
    		"country-code": "643"
    	},
    	{
    		name: "Rwanda",
    		"alpha-2": "RW",
    		"country-code": "646"
    	},
    	{
    		name: "Saint Barthélemy",
    		"alpha-2": "BL",
    		"country-code": "652"
    	},
    	{
    		name: "Saint Helena, Ascension and Tristan da Cunha",
    		"alpha-2": "SH",
    		"country-code": "654"
    	},
    	{
    		name: "Saint Kitts and Nevis",
    		"alpha-2": "KN",
    		"country-code": "659"
    	},
    	{
    		name: "Saint Lucia",
    		"alpha-2": "LC",
    		"country-code": "662"
    	},
    	{
    		name: "Saint Martin (French part)",
    		"alpha-2": "MF",
    		"country-code": "663"
    	},
    	{
    		name: "Saint Pierre and Miquelon",
    		"alpha-2": "PM",
    		"country-code": "666"
    	},
    	{
    		name: "Saint Vincent and the Grenadines",
    		"alpha-2": "VC",
    		"country-code": "670"
    	},
    	{
    		name: "Samoa",
    		"alpha-2": "WS",
    		"country-code": "882"
    	},
    	{
    		name: "San Marino",
    		"alpha-2": "SM",
    		"country-code": "674"
    	},
    	{
    		name: "Sao Tome and Principe",
    		"alpha-2": "ST",
    		"country-code": "678"
    	},
    	{
    		name: "Saudi Arabia",
    		"alpha-2": "SA",
    		"country-code": "682"
    	},
    	{
    		name: "Senegal",
    		"alpha-2": "SN",
    		"country-code": "686"
    	},
    	{
    		name: "Serbia",
    		"alpha-2": "RS",
    		"country-code": "688"
    	},
    	{
    		name: "Seychelles",
    		"alpha-2": "SC",
    		"country-code": "690"
    	},
    	{
    		name: "Sierra Leone",
    		"alpha-2": "SL",
    		"country-code": "694"
    	},
    	{
    		name: "Singapore",
    		"alpha-2": "SG",
    		"country-code": "702"
    	},
    	{
    		name: "Sint Maarten (Dutch part)",
    		"alpha-2": "SX",
    		"country-code": "534"
    	},
    	{
    		name: "Slovakia",
    		"alpha-2": "SK",
    		"country-code": "703"
    	},
    	{
    		name: "Slovenia",
    		"alpha-2": "SI",
    		"country-code": "705"
    	},
    	{
    		name: "Solomon Islands",
    		"alpha-2": "SB",
    		"country-code": "090"
    	},
    	{
    		name: "Somalia",
    		"alpha-2": "SO",
    		"country-code": "706"
    	},
    	{
    		name: "South Africa",
    		"alpha-2": "ZA",
    		"country-code": "710"
    	},
    	{
    		name: "South Georgia and the South Sandwich Islands",
    		"alpha-2": "GS",
    		"country-code": "239"
    	},
    	{
    		name: "South Sudan",
    		"alpha-2": "SS",
    		"country-code": "728"
    	},
    	{
    		name: "Spain",
    		"alpha-2": "ES",
    		"country-code": "724"
    	},
    	{
    		name: "Sri Lanka",
    		"alpha-2": "LK",
    		"country-code": "144"
    	},
    	{
    		name: "Sudan",
    		"alpha-2": "SD",
    		"country-code": "729"
    	},
    	{
    		name: "Suriname",
    		"alpha-2": "SR",
    		"country-code": "740"
    	},
    	{
    		name: "Svalbard and Jan Mayen",
    		"alpha-2": "SJ",
    		"country-code": "744"
    	},
    	{
    		name: "Sweden",
    		"alpha-2": "SE",
    		"country-code": "752"
    	},
    	{
    		name: "Switzerland",
    		"alpha-2": "CH",
    		"country-code": "756"
    	},
    	{
    		name: "Syrian Arab Republic",
    		"alpha-2": "SY",
    		"country-code": "760"
    	},
    	{
    		name: "Taiwan, Province of China",
    		"alpha-2": "TW",
    		"country-code": "158"
    	},
    	{
    		name: "Tajikistan",
    		"alpha-2": "TJ",
    		"country-code": "762"
    	},
    	{
    		name: "Tanzania, United Republic of",
    		"alpha-2": "TZ",
    		"country-code": "834"
    	},
    	{
    		name: "Thailand",
    		"alpha-2": "TH",
    		"country-code": "764"
    	},
    	{
    		name: "Timor-Leste",
    		"alpha-2": "TL",
    		"country-code": "626"
    	},
    	{
    		name: "Togo",
    		"alpha-2": "TG",
    		"country-code": "768"
    	},
    	{
    		name: "Tokelau",
    		"alpha-2": "TK",
    		"country-code": "772"
    	},
    	{
    		name: "Tonga",
    		"alpha-2": "TO",
    		"country-code": "776"
    	},
    	{
    		name: "Trinidad and Tobago",
    		"alpha-2": "TT",
    		"country-code": "780"
    	},
    	{
    		name: "Tunisia",
    		"alpha-2": "TN",
    		"country-code": "788"
    	},
    	{
    		name: "Turkey",
    		"alpha-2": "TR",
    		"country-code": "792"
    	},
    	{
    		name: "Turkmenistan",
    		"alpha-2": "TM",
    		"country-code": "795"
    	},
    	{
    		name: "Turks and Caicos Islands",
    		"alpha-2": "TC",
    		"country-code": "796"
    	},
    	{
    		name: "Tuvalu",
    		"alpha-2": "TV",
    		"country-code": "798"
    	},
    	{
    		name: "Uganda",
    		"alpha-2": "UG",
    		"country-code": "800"
    	},
    	{
    		name: "Ukraine",
    		"alpha-2": "UA",
    		"country-code": "804"
    	},
    	{
    		name: "UAE",
    		"alpha-2": "AE",
    		"country-code": "784"
    	},
    	{
    		name: "United Kingdom",
    		"alpha-2": "GB",
    		"country-code": "826"
    	},
    	{
    		name: "United States of America",
    		"alpha-2": "US",
    		"country-code": "840"
    	},
    	{
    		name: "United States Minor Outlying Islands",
    		"alpha-2": "UM",
    		"country-code": "581"
    	},
    	{
    		name: "Uruguay",
    		"alpha-2": "UY",
    		"country-code": "858"
    	},
    	{
    		name: "Uzbekistan",
    		"alpha-2": "UZ",
    		"country-code": "860"
    	},
    	{
    		name: "Vanuatu",
    		"alpha-2": "VU",
    		"country-code": "548"
    	},
    	{
    		name: "Venezuela (Bolivarian Republic of)",
    		"alpha-2": "VE",
    		"country-code": "862"
    	},
    	{
    		name: "Vietnam",
    		"alpha-2": "VN",
    		"country-code": "704"
    	},
    	{
    		name: "Virgin Islands (British)",
    		"alpha-2": "VG",
    		"country-code": "092"
    	},
    	{
    		name: "Virgin Islands (U.S.)",
    		"alpha-2": "VI",
    		"country-code": "850"
    	},
    	{
    		name: "Wallis and Futuna",
    		"alpha-2": "WF",
    		"country-code": "876"
    	},
    	{
    		name: "Western Sahara",
    		"alpha-2": "EH",
    		"country-code": "732"
    	},
    	{
    		name: "Yemen",
    		"alpha-2": "YE",
    		"country-code": "887"
    	},
    	{
    		name: "Zambia",
    		"alpha-2": "ZM",
    		"country-code": "894"
    	},
    	{
    		name: "Zimbabwe",
    		"alpha-2": "ZW",
    		"country-code": "716"
    	}
    ];

    var topojsonClient = createCommonjsModule(function (module, exports) {
    // https://github.com/topojson/topojson-client v3.1.0 Copyright 2019 Mike Bostock
    !function(e,t){t(exports);}(commonjsGlobal,function(e){function t(e){return e}function r(e){if(null==e)return t;var r,n,o=e.scale[0],a=e.scale[1],i=e.translate[0],c=e.translate[1];return function(e,t){t||(r=n=0);var u=2,f=e.length,s=new Array(f);for(s[0]=(r+=e[0])*o+i,s[1]=(n+=e[1])*a+c;u<f;)s[u]=e[u],++u;return s}}function n(e){var t,n=r(e.transform),o=1/0,a=o,i=-o,c=-o;function u(e){(e=n(e))[0]<o&&(o=e[0]),e[0]>i&&(i=e[0]),e[1]<a&&(a=e[1]),e[1]>c&&(c=e[1]);}function f(e){switch(e.type){case"GeometryCollection":e.geometries.forEach(f);break;case"Point":u(e.coordinates);break;case"MultiPoint":e.coordinates.forEach(u);}}for(t in e.arcs.forEach(function(e){for(var t,r=-1,u=e.length;++r<u;)(t=n(e[r],r))[0]<o&&(o=t[0]),t[0]>i&&(i=t[0]),t[1]<a&&(a=t[1]),t[1]>c&&(c=t[1]);}),e.objects)f(e.objects[t]);return [o,a,i,c]}function o(e,t){var r=t.id,n=t.bbox,o=null==t.properties?{}:t.properties,i=a(e,t);return null==r&&null==n?{type:"Feature",properties:o,geometry:i}:null==n?{type:"Feature",id:r,properties:o,geometry:i}:{type:"Feature",id:r,bbox:n,properties:o,geometry:i}}function a(e,t){var n=r(e.transform),o=e.arcs;function a(e,t){t.length&&t.pop();for(var r=o[e<0?~e:e],a=0,i=r.length;a<i;++a)t.push(n(r[a],a));e<0&&function(e,t){for(var r,n=e.length,o=n-t;o<--n;)r=e[o],e[o++]=e[n],e[n]=r;}(t,i);}function i(e){return n(e)}function c(e){for(var t=[],r=0,n=e.length;r<n;++r)a(e[r],t);return t.length<2&&t.push(t[0]),t}function u(e){for(var t=c(e);t.length<4;)t.push(t[0]);return t}function f(e){return e.map(u)}return function e(t){var r,n=t.type;switch(n){case"GeometryCollection":return {type:n,geometries:t.geometries.map(e)};case"Point":r=i(t.coordinates);break;case"MultiPoint":r=t.coordinates.map(i);break;case"LineString":r=c(t.arcs);break;case"MultiLineString":r=t.arcs.map(c);break;case"Polygon":r=f(t.arcs);break;case"MultiPolygon":r=t.arcs.map(f);break;default:return null}return {type:n,coordinates:r}}(t)}function i(e,t){var r={},n={},o={},a=[],i=-1;function c(e,t){for(var n in e){var o=e[n];delete t[o.start],delete o.start,delete o.end,o.forEach(function(e){r[e<0?~e:e]=1;}),a.push(o);}}return t.forEach(function(r,n){var o,a=e.arcs[r<0?~r:r];a.length<3&&!a[1][0]&&!a[1][1]&&(o=t[++i],t[i]=r,t[n]=o);}),t.forEach(function(t){var r,a,i=function(t){var r,n=e.arcs[t<0?~t:t],o=n[0];e.transform?(r=[0,0],n.forEach(function(e){r[0]+=e[0],r[1]+=e[1];})):r=n[n.length-1];return t<0?[r,o]:[o,r]}(t),c=i[0],u=i[1];if(r=o[c])if(delete o[r.end],r.push(t),r.end=u,a=n[u]){delete n[a.start];var f=a===r?r:r.concat(a);n[f.start=r.start]=o[f.end=a.end]=f;}else n[r.start]=o[r.end]=r;else if(r=n[u])if(delete n[r.start],r.unshift(t),r.start=c,a=o[c]){delete o[a.end];var s=a===r?r:a.concat(r);n[s.start=a.start]=o[s.end=r.end]=s;}else n[r.start]=o[r.end]=r;else n[(r=[t]).start=c]=o[r.end=u]=r;}),c(o,n),c(n,o),t.forEach(function(e){r[e<0?~e:e]||a.push([e]);}),a}function c(e,t,r){var n,o,a;if(arguments.length>1)n=function(e,t,r){var n,o=[],a=[];function i(e){var t=e<0?~e:e;(a[t]||(a[t]=[])).push({i:e,g:n});}function c(e){e.forEach(i);}function u(e){e.forEach(c);}return function e(t){switch(n=t,t.type){case"GeometryCollection":t.geometries.forEach(e);break;case"LineString":c(t.arcs);break;case"MultiLineString":case"Polygon":u(t.arcs);break;case"MultiPolygon":!function(e){e.forEach(u);}(t.arcs);}}(t),a.forEach(null==r?function(e){o.push(e[0].i);}:function(e){r(e[0].g,e[e.length-1].g)&&o.push(e[0].i);}),o}(0,t,r);else for(o=0,n=new Array(a=e.arcs.length);o<a;++o)n[o]=o;return {type:"MultiLineString",arcs:i(e,n)}}function u(e,t){var r={},n=[],o=[];function c(e){e.forEach(function(t){t.forEach(function(t){(r[t=t<0?~t:t]||(r[t]=[])).push(e);});}),n.push(e);}function u(t){return function(e){for(var t,r=-1,n=e.length,o=e[n-1],a=0;++r<n;)t=o,o=e[r],a+=t[0]*o[1]-t[1]*o[0];return Math.abs(a)}(a(e,{type:"Polygon",arcs:[t]}).coordinates[0])}return t.forEach(function e(t){switch(t.type){case"GeometryCollection":t.geometries.forEach(e);break;case"Polygon":c(t.arcs);break;case"MultiPolygon":t.arcs.forEach(c);}}),n.forEach(function(e){if(!e._){var t=[],n=[e];for(e._=1,o.push(t);e=n.pop();)t.push(e),e.forEach(function(e){e.forEach(function(e){r[e<0?~e:e].forEach(function(e){e._||(e._=1,n.push(e));});});});}}),n.forEach(function(e){delete e._;}),{type:"MultiPolygon",arcs:o.map(function(t){var n,o=[];if(t.forEach(function(e){e.forEach(function(e){e.forEach(function(e){r[e<0?~e:e].length<2&&o.push(e);});});}),(n=(o=i(e,o)).length)>1)for(var a,c,f=1,s=u(o[0]);f<n;++f)(a=u(o[f]))>s&&(c=o[0],o[0]=o[f],o[f]=c,s=a);return o}).filter(function(e){return e.length>0})}}function f(e,t){for(var r=0,n=e.length;r<n;){var o=r+n>>>1;e[o]<t?r=o+1:n=o;}return r}function s(e){if(null==e)return t;var r,n,o=e.scale[0],a=e.scale[1],i=e.translate[0],c=e.translate[1];return function(e,t){t||(r=n=0);var u=2,f=e.length,s=new Array(f),l=Math.round((e[0]-i)/o),h=Math.round((e[1]-c)/a);for(s[0]=l-r,r=l,s[1]=h-n,n=h;u<f;)s[u]=e[u],++u;return s}}e.bbox=n,e.feature=function(e,t){return "string"==typeof t&&(t=e.objects[t]),"GeometryCollection"===t.type?{type:"FeatureCollection",features:t.geometries.map(function(t){return o(e,t)})}:o(e,t)},e.merge=function(e){return a(e,u.apply(this,arguments))},e.mergeArcs=u,e.mesh=function(e){return a(e,c.apply(this,arguments))},e.meshArcs=c,e.neighbors=function(e){var t={},r=e.map(function(){return []});function n(e,r){e.forEach(function(e){e<0&&(e=~e);var n=t[e];n?n.push(r):t[e]=[r];});}function o(e,t){e.forEach(function(e){n(e,t);});}var a={LineString:n,MultiLineString:o,Polygon:o,MultiPolygon:function(e,t){e.forEach(function(e){o(e,t);});}};for(var i in e.forEach(function e(t,r){"GeometryCollection"===t.type?t.geometries.forEach(function(t){e(t,r);}):t.type in a&&a[t.type](t.arcs,r);}),t)for(var c=t[i],u=c.length,s=0;s<u;++s)for(var l=s+1;l<u;++l){var h,p=c[s],g=c[l];(h=r[p])[i=f(h,g)]!==g&&h.splice(i,0,g),(h=r[g])[i=f(h,p)]!==p&&h.splice(i,0,p);}return r},e.quantize=function(e,t){if(e.transform)throw new Error("already quantized");if(t&&t.scale)u=e.bbox;else {if(!((r=Math.floor(t))>=2))throw new Error("n must be ≥2");var r,o=(u=e.bbox||n(e))[0],a=u[1],i=u[2],c=u[3];t={scale:[i-o?(i-o)/(r-1):1,c-a?(c-a)/(r-1):1],translate:[o,a]};}var u,f,l=s(t),h=e.objects,p={};function g(e){return l(e)}function y(e){var t;switch(e.type){case"GeometryCollection":t={type:"GeometryCollection",geometries:e.geometries.map(y)};break;case"Point":t={type:"Point",coordinates:g(e.coordinates)};break;case"MultiPoint":t={type:"MultiPoint",coordinates:e.coordinates.map(g)};break;default:return e}return null!=e.id&&(t.id=e.id),null!=e.bbox&&(t.bbox=e.bbox),null!=e.properties&&(t.properties=e.properties),t}for(f in h)p[f]=y(h[f]);return {type:"Topology",bbox:u,transform:t,objects:p,arcs:e.arcs.map(function(e){var t,r=0,n=1,o=e.length,a=new Array(o);for(a[0]=l(e[0],0);++r<o;)((t=l(e[r],r))[0]||t[1])&&(a[n++]=t);return 1===n&&(a[n++]=[0,0]),a.length=n,a})}},e.transform=r,e.untransform=s,Object.defineProperty(e,"__esModule",{value:!0});});
    });

    var topojson = /*@__PURE__*/getDefaultExportFromCjs(topojsonClient);

    var noop = {value: () => {}};

    function dispatch() {
      for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
        if (!(t = arguments[i] + "") || (t in _) || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
        _[t] = [];
      }
      return new Dispatch(_);
    }

    function Dispatch(_) {
      this._ = _;
    }

    function parseTypenames$2(typenames, types) {
      return typenames.trim().split(/^|\s+/).map(function(t) {
        var name = "", i = t.indexOf(".");
        if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
        if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
        return {type: t, name: name};
      });
    }

    Dispatch.prototype = dispatch.prototype = {
      constructor: Dispatch,
      on: function(typename, callback) {
        var _ = this._,
            T = parseTypenames$2(typename + "", _),
            t,
            i = -1,
            n = T.length;

        // If no callback was specified, return the callback of the given type and name.
        if (arguments.length < 2) {
          while (++i < n) if ((t = (typename = T[i]).type) && (t = get(_[t], typename.name))) return t;
          return;
        }

        // If a type was specified, set the callback for the given type and name.
        // Otherwise, if a null callback was specified, remove callbacks of the given name.
        if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
        while (++i < n) {
          if (t = (typename = T[i]).type) _[t] = set(_[t], typename.name, callback);
          else if (callback == null) for (t in _) _[t] = set(_[t], typename.name, null);
        }

        return this;
      },
      copy: function() {
        var copy = {}, _ = this._;
        for (var t in _) copy[t] = _[t].slice();
        return new Dispatch(copy);
      },
      call: function(type, that) {
        if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
        if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
        for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
      },
      apply: function(type, that, args) {
        if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
        for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
      }
    };

    function get(type, name) {
      for (var i = 0, n = type.length, c; i < n; ++i) {
        if ((c = type[i]).name === name) {
          return c.value;
        }
      }
    }

    function set(type, name, callback) {
      for (var i = 0, n = type.length; i < n; ++i) {
        if (type[i].name === name) {
          type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
          break;
        }
      }
      if (callback != null) type.push({name: name, value: callback});
      return type;
    }

    var xhtml$1 = "http://www.w3.org/1999/xhtml";

    var namespaces$1 = {
      svg: "http://www.w3.org/2000/svg",
      xhtml: xhtml$1,
      xlink: "http://www.w3.org/1999/xlink",
      xml: "http://www.w3.org/XML/1998/namespace",
      xmlns: "http://www.w3.org/2000/xmlns/"
    };

    function namespace$1(name) {
      var prefix = name += "", i = prefix.indexOf(":");
      if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
      return namespaces$1.hasOwnProperty(prefix) ? {space: namespaces$1[prefix], local: name} : name; // eslint-disable-line no-prototype-builtins
    }

    function creatorInherit$1(name) {
      return function() {
        var document = this.ownerDocument,
            uri = this.namespaceURI;
        return uri === xhtml$1 && document.documentElement.namespaceURI === xhtml$1
            ? document.createElement(name)
            : document.createElementNS(uri, name);
      };
    }

    function creatorFixed$1(fullname) {
      return function() {
        return this.ownerDocument.createElementNS(fullname.space, fullname.local);
      };
    }

    function creator$1(name) {
      var fullname = namespace$1(name);
      return (fullname.local
          ? creatorFixed$1
          : creatorInherit$1)(fullname);
    }

    function none$1() {}

    function selector$1(selector) {
      return selector == null ? none$1 : function() {
        return this.querySelector(selector);
      };
    }

    function selection_select$1(select) {
      if (typeof select !== "function") select = selector$1(select);

      for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
          if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
            if ("__data__" in node) subnode.__data__ = node.__data__;
            subgroup[i] = subnode;
          }
        }
      }

      return new Selection$1(subgroups, this._parents);
    }

    // Given something array like (or null), returns something that is strictly an
    // array. This is used to ensure that array-like objects passed to d3.selectAll
    // or selection.selectAll are converted into proper arrays when creating a
    // selection; we don’t ever want to create a selection backed by a live
    // HTMLCollection or NodeList. However, note that selection.selectAll will use a
    // static NodeList as a group, since it safely derived from querySelectorAll.
    function array$1(x) {
      return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
    }

    function empty$1() {
      return [];
    }

    function selectorAll$1(selector) {
      return selector == null ? empty$1 : function() {
        return this.querySelectorAll(selector);
      };
    }

    function arrayAll$1(select) {
      return function() {
        return array$1(select.apply(this, arguments));
      };
    }

    function selection_selectAll$1(select) {
      if (typeof select === "function") select = arrayAll$1(select);
      else select = selectorAll$1(select);

      for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
          if (node = group[i]) {
            subgroups.push(select.call(node, node.__data__, i, group));
            parents.push(node);
          }
        }
      }

      return new Selection$1(subgroups, parents);
    }

    function matcher$1(selector) {
      return function() {
        return this.matches(selector);
      };
    }

    function childMatcher$1(selector) {
      return function(node) {
        return node.matches(selector);
      };
    }

    var find$1 = Array.prototype.find;

    function childFind$1(match) {
      return function() {
        return find$1.call(this.children, match);
      };
    }

    function childFirst$1() {
      return this.firstElementChild;
    }

    function selection_selectChild$1(match) {
      return this.select(match == null ? childFirst$1
          : childFind$1(typeof match === "function" ? match : childMatcher$1(match)));
    }

    var filter$1 = Array.prototype.filter;

    function children$1() {
      return Array.from(this.children);
    }

    function childrenFilter$1(match) {
      return function() {
        return filter$1.call(this.children, match);
      };
    }

    function selection_selectChildren$1(match) {
      return this.selectAll(match == null ? children$1
          : childrenFilter$1(typeof match === "function" ? match : childMatcher$1(match)));
    }

    function selection_filter$1(match) {
      if (typeof match !== "function") match = matcher$1(match);

      for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
          if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
            subgroup.push(node);
          }
        }
      }

      return new Selection$1(subgroups, this._parents);
    }

    function sparse$1(update) {
      return new Array(update.length);
    }

    function selection_enter$1() {
      return new Selection$1(this._enter || this._groups.map(sparse$1), this._parents);
    }

    function EnterNode$1(parent, datum) {
      this.ownerDocument = parent.ownerDocument;
      this.namespaceURI = parent.namespaceURI;
      this._next = null;
      this._parent = parent;
      this.__data__ = datum;
    }

    EnterNode$1.prototype = {
      constructor: EnterNode$1,
      appendChild: function(child) { return this._parent.insertBefore(child, this._next); },
      insertBefore: function(child, next) { return this._parent.insertBefore(child, next); },
      querySelector: function(selector) { return this._parent.querySelector(selector); },
      querySelectorAll: function(selector) { return this._parent.querySelectorAll(selector); }
    };

    function constant$2(x) {
      return function() {
        return x;
      };
    }

    function bindIndex$1(parent, group, enter, update, exit, data) {
      var i = 0,
          node,
          groupLength = group.length,
          dataLength = data.length;

      // Put any non-null nodes that fit into update.
      // Put any null nodes into enter.
      // Put any remaining data into enter.
      for (; i < dataLength; ++i) {
        if (node = group[i]) {
          node.__data__ = data[i];
          update[i] = node;
        } else {
          enter[i] = new EnterNode$1(parent, data[i]);
        }
      }

      // Put any non-null nodes that don’t fit into exit.
      for (; i < groupLength; ++i) {
        if (node = group[i]) {
          exit[i] = node;
        }
      }
    }

    function bindKey$1(parent, group, enter, update, exit, data, key) {
      var i,
          node,
          nodeByKeyValue = new Map,
          groupLength = group.length,
          dataLength = data.length,
          keyValues = new Array(groupLength),
          keyValue;

      // Compute the key for each node.
      // If multiple nodes have the same key, the duplicates are added to exit.
      for (i = 0; i < groupLength; ++i) {
        if (node = group[i]) {
          keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
          if (nodeByKeyValue.has(keyValue)) {
            exit[i] = node;
          } else {
            nodeByKeyValue.set(keyValue, node);
          }
        }
      }

      // Compute the key for each datum.
      // If there a node associated with this key, join and add it to update.
      // If there is not (or the key is a duplicate), add it to enter.
      for (i = 0; i < dataLength; ++i) {
        keyValue = key.call(parent, data[i], i, data) + "";
        if (node = nodeByKeyValue.get(keyValue)) {
          update[i] = node;
          node.__data__ = data[i];
          nodeByKeyValue.delete(keyValue);
        } else {
          enter[i] = new EnterNode$1(parent, data[i]);
        }
      }

      // Add any remaining nodes that were not bound to data to exit.
      for (i = 0; i < groupLength; ++i) {
        if ((node = group[i]) && (nodeByKeyValue.get(keyValues[i]) === node)) {
          exit[i] = node;
        }
      }
    }

    function datum$1(node) {
      return node.__data__;
    }

    function selection_data$1(value, key) {
      if (!arguments.length) return Array.from(this, datum$1);

      var bind = key ? bindKey$1 : bindIndex$1,
          parents = this._parents,
          groups = this._groups;

      if (typeof value !== "function") value = constant$2(value);

      for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
        var parent = parents[j],
            group = groups[j],
            groupLength = group.length,
            data = arraylike(value.call(parent, parent && parent.__data__, j, parents)),
            dataLength = data.length,
            enterGroup = enter[j] = new Array(dataLength),
            updateGroup = update[j] = new Array(dataLength),
            exitGroup = exit[j] = new Array(groupLength);

        bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);

        // Now connect the enter nodes to their following update node, such that
        // appendChild can insert the materialized enter node before this node,
        // rather than at the end of the parent node.
        for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
          if (previous = enterGroup[i0]) {
            if (i0 >= i1) i1 = i0 + 1;
            while (!(next = updateGroup[i1]) && ++i1 < dataLength);
            previous._next = next || null;
          }
        }
      }

      update = new Selection$1(update, parents);
      update._enter = enter;
      update._exit = exit;
      return update;
    }

    // Given some data, this returns an array-like view of it: an object that
    // exposes a length property and allows numeric indexing. Note that unlike
    // selectAll, this isn’t worried about “live” collections because the resulting
    // array will only be used briefly while data is being bound. (It is possible to
    // cause the data to change while iterating by using a key function, but please
    // don’t; we’d rather avoid a gratuitous copy.)
    function arraylike(data) {
      return typeof data === "object" && "length" in data
        ? data // Array, TypedArray, NodeList, array-like
        : Array.from(data); // Map, Set, iterable, string, or anything else
    }

    function selection_exit$1() {
      return new Selection$1(this._exit || this._groups.map(sparse$1), this._parents);
    }

    function selection_join$1(onenter, onupdate, onexit) {
      var enter = this.enter(), update = this, exit = this.exit();
      if (typeof onenter === "function") {
        enter = onenter(enter);
        if (enter) enter = enter.selection();
      } else {
        enter = enter.append(onenter + "");
      }
      if (onupdate != null) {
        update = onupdate(update);
        if (update) update = update.selection();
      }
      if (onexit == null) exit.remove(); else onexit(exit);
      return enter && update ? enter.merge(update).order() : update;
    }

    function selection_merge$1(context) {
      var selection = context.selection ? context.selection() : context;

      for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
        for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
          if (node = group0[i] || group1[i]) {
            merge[i] = node;
          }
        }
      }

      for (; j < m0; ++j) {
        merges[j] = groups0[j];
      }

      return new Selection$1(merges, this._parents);
    }

    function selection_order$1() {

      for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
        for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
          if (node = group[i]) {
            if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
            next = node;
          }
        }
      }

      return this;
    }

    function selection_sort$1(compare) {
      if (!compare) compare = ascending$1;

      function compareNode(a, b) {
        return a && b ? compare(a.__data__, b.__data__) : !a - !b;
      }

      for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
          if (node = group[i]) {
            sortgroup[i] = node;
          }
        }
        sortgroup.sort(compareNode);
      }

      return new Selection$1(sortgroups, this._parents).order();
    }

    function ascending$1(a, b) {
      return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
    }

    function selection_call$1() {
      var callback = arguments[0];
      arguments[0] = this;
      callback.apply(null, arguments);
      return this;
    }

    function selection_nodes$1() {
      return Array.from(this);
    }

    function selection_node$1() {

      for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
        for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
          var node = group[i];
          if (node) return node;
        }
      }

      return null;
    }

    function selection_size$1() {
      let size = 0;
      for (const node of this) ++size; // eslint-disable-line no-unused-vars
      return size;
    }

    function selection_empty$1() {
      return !this.node();
    }

    function selection_each$1(callback) {

      for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
        for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
          if (node = group[i]) callback.call(node, node.__data__, i, group);
        }
      }

      return this;
    }

    function attrRemove$1(name) {
      return function() {
        this.removeAttribute(name);
      };
    }

    function attrRemoveNS$1(fullname) {
      return function() {
        this.removeAttributeNS(fullname.space, fullname.local);
      };
    }

    function attrConstant$1(name, value) {
      return function() {
        this.setAttribute(name, value);
      };
    }

    function attrConstantNS$1(fullname, value) {
      return function() {
        this.setAttributeNS(fullname.space, fullname.local, value);
      };
    }

    function attrFunction$1(name, value) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) this.removeAttribute(name);
        else this.setAttribute(name, v);
      };
    }

    function attrFunctionNS$1(fullname, value) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
        else this.setAttributeNS(fullname.space, fullname.local, v);
      };
    }

    function selection_attr$1(name, value) {
      var fullname = namespace$1(name);

      if (arguments.length < 2) {
        var node = this.node();
        return fullname.local
            ? node.getAttributeNS(fullname.space, fullname.local)
            : node.getAttribute(fullname);
      }

      return this.each((value == null
          ? (fullname.local ? attrRemoveNS$1 : attrRemove$1) : (typeof value === "function"
          ? (fullname.local ? attrFunctionNS$1 : attrFunction$1)
          : (fullname.local ? attrConstantNS$1 : attrConstant$1)))(fullname, value));
    }

    function defaultView$1(node) {
      return (node.ownerDocument && node.ownerDocument.defaultView) // node is a Node
          || (node.document && node) // node is a Window
          || node.defaultView; // node is a Document
    }

    function styleRemove$1(name) {
      return function() {
        this.style.removeProperty(name);
      };
    }

    function styleConstant$1(name, value, priority) {
      return function() {
        this.style.setProperty(name, value, priority);
      };
    }

    function styleFunction$1(name, value, priority) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) this.style.removeProperty(name);
        else this.style.setProperty(name, v, priority);
      };
    }

    function selection_style$1(name, value, priority) {
      return arguments.length > 1
          ? this.each((value == null
                ? styleRemove$1 : typeof value === "function"
                ? styleFunction$1
                : styleConstant$1)(name, value, priority == null ? "" : priority))
          : styleValue$1(this.node(), name);
    }

    function styleValue$1(node, name) {
      return node.style.getPropertyValue(name)
          || defaultView$1(node).getComputedStyle(node, null).getPropertyValue(name);
    }

    function propertyRemove$1(name) {
      return function() {
        delete this[name];
      };
    }

    function propertyConstant$1(name, value) {
      return function() {
        this[name] = value;
      };
    }

    function propertyFunction$1(name, value) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) delete this[name];
        else this[name] = v;
      };
    }

    function selection_property$1(name, value) {
      return arguments.length > 1
          ? this.each((value == null
              ? propertyRemove$1 : typeof value === "function"
              ? propertyFunction$1
              : propertyConstant$1)(name, value))
          : this.node()[name];
    }

    function classArray$1(string) {
      return string.trim().split(/^|\s+/);
    }

    function classList$1(node) {
      return node.classList || new ClassList$1(node);
    }

    function ClassList$1(node) {
      this._node = node;
      this._names = classArray$1(node.getAttribute("class") || "");
    }

    ClassList$1.prototype = {
      add: function(name) {
        var i = this._names.indexOf(name);
        if (i < 0) {
          this._names.push(name);
          this._node.setAttribute("class", this._names.join(" "));
        }
      },
      remove: function(name) {
        var i = this._names.indexOf(name);
        if (i >= 0) {
          this._names.splice(i, 1);
          this._node.setAttribute("class", this._names.join(" "));
        }
      },
      contains: function(name) {
        return this._names.indexOf(name) >= 0;
      }
    };

    function classedAdd$1(node, names) {
      var list = classList$1(node), i = -1, n = names.length;
      while (++i < n) list.add(names[i]);
    }

    function classedRemove$1(node, names) {
      var list = classList$1(node), i = -1, n = names.length;
      while (++i < n) list.remove(names[i]);
    }

    function classedTrue$1(names) {
      return function() {
        classedAdd$1(this, names);
      };
    }

    function classedFalse$1(names) {
      return function() {
        classedRemove$1(this, names);
      };
    }

    function classedFunction$1(names, value) {
      return function() {
        (value.apply(this, arguments) ? classedAdd$1 : classedRemove$1)(this, names);
      };
    }

    function selection_classed$1(name, value) {
      var names = classArray$1(name + "");

      if (arguments.length < 2) {
        var list = classList$1(this.node()), i = -1, n = names.length;
        while (++i < n) if (!list.contains(names[i])) return false;
        return true;
      }

      return this.each((typeof value === "function"
          ? classedFunction$1 : value
          ? classedTrue$1
          : classedFalse$1)(names, value));
    }

    function textRemove$1() {
      this.textContent = "";
    }

    function textConstant$1(value) {
      return function() {
        this.textContent = value;
      };
    }

    function textFunction$1(value) {
      return function() {
        var v = value.apply(this, arguments);
        this.textContent = v == null ? "" : v;
      };
    }

    function selection_text$1(value) {
      return arguments.length
          ? this.each(value == null
              ? textRemove$1 : (typeof value === "function"
              ? textFunction$1
              : textConstant$1)(value))
          : this.node().textContent;
    }

    function htmlRemove$1() {
      this.innerHTML = "";
    }

    function htmlConstant$1(value) {
      return function() {
        this.innerHTML = value;
      };
    }

    function htmlFunction$1(value) {
      return function() {
        var v = value.apply(this, arguments);
        this.innerHTML = v == null ? "" : v;
      };
    }

    function selection_html$1(value) {
      return arguments.length
          ? this.each(value == null
              ? htmlRemove$1 : (typeof value === "function"
              ? htmlFunction$1
              : htmlConstant$1)(value))
          : this.node().innerHTML;
    }

    function raise$1() {
      if (this.nextSibling) this.parentNode.appendChild(this);
    }

    function selection_raise$1() {
      return this.each(raise$1);
    }

    function lower$1() {
      if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
    }

    function selection_lower$1() {
      return this.each(lower$1);
    }

    function selection_append$1(name) {
      var create = typeof name === "function" ? name : creator$1(name);
      return this.select(function() {
        return this.appendChild(create.apply(this, arguments));
      });
    }

    function constantNull$1() {
      return null;
    }

    function selection_insert$1(name, before) {
      var create = typeof name === "function" ? name : creator$1(name),
          select = before == null ? constantNull$1 : typeof before === "function" ? before : selector$1(before);
      return this.select(function() {
        return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
      });
    }

    function remove$1() {
      var parent = this.parentNode;
      if (parent) parent.removeChild(this);
    }

    function selection_remove$1() {
      return this.each(remove$1);
    }

    function selection_cloneShallow$1() {
      var clone = this.cloneNode(false), parent = this.parentNode;
      return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
    }

    function selection_cloneDeep$1() {
      var clone = this.cloneNode(true), parent = this.parentNode;
      return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
    }

    function selection_clone$1(deep) {
      return this.select(deep ? selection_cloneDeep$1 : selection_cloneShallow$1);
    }

    function selection_datum$1(value) {
      return arguments.length
          ? this.property("__data__", value)
          : this.node().__data__;
    }

    function contextListener$1(listener) {
      return function(event) {
        listener.call(this, event, this.__data__);
      };
    }

    function parseTypenames$1(typenames) {
      return typenames.trim().split(/^|\s+/).map(function(t) {
        var name = "", i = t.indexOf(".");
        if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
        return {type: t, name: name};
      });
    }

    function onRemove$1(typename) {
      return function() {
        var on = this.__on;
        if (!on) return;
        for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
          if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
            this.removeEventListener(o.type, o.listener, o.options);
          } else {
            on[++i] = o;
          }
        }
        if (++i) on.length = i;
        else delete this.__on;
      };
    }

    function onAdd$1(typename, value, options) {
      return function() {
        var on = this.__on, o, listener = contextListener$1(value);
        if (on) for (var j = 0, m = on.length; j < m; ++j) {
          if ((o = on[j]).type === typename.type && o.name === typename.name) {
            this.removeEventListener(o.type, o.listener, o.options);
            this.addEventListener(o.type, o.listener = listener, o.options = options);
            o.value = value;
            return;
          }
        }
        this.addEventListener(typename.type, listener, options);
        o = {type: typename.type, name: typename.name, value: value, listener: listener, options: options};
        if (!on) this.__on = [o];
        else on.push(o);
      };
    }

    function selection_on$1(typename, value, options) {
      var typenames = parseTypenames$1(typename + ""), i, n = typenames.length, t;

      if (arguments.length < 2) {
        var on = this.node().__on;
        if (on) for (var j = 0, m = on.length, o; j < m; ++j) {
          for (i = 0, o = on[j]; i < n; ++i) {
            if ((t = typenames[i]).type === o.type && t.name === o.name) {
              return o.value;
            }
          }
        }
        return;
      }

      on = value ? onAdd$1 : onRemove$1;
      for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
      return this;
    }

    function dispatchEvent$1(node, type, params) {
      var window = defaultView$1(node),
          event = window.CustomEvent;

      if (typeof event === "function") {
        event = new event(type, params);
      } else {
        event = window.document.createEvent("Event");
        if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
        else event.initEvent(type, false, false);
      }

      node.dispatchEvent(event);
    }

    function dispatchConstant$1(type, params) {
      return function() {
        return dispatchEvent$1(this, type, params);
      };
    }

    function dispatchFunction$1(type, params) {
      return function() {
        return dispatchEvent$1(this, type, params.apply(this, arguments));
      };
    }

    function selection_dispatch$1(type, params) {
      return this.each((typeof params === "function"
          ? dispatchFunction$1
          : dispatchConstant$1)(type, params));
    }

    function* selection_iterator$1() {
      for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
        for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
          if (node = group[i]) yield node;
        }
      }
    }

    var root$1 = [null];

    function Selection$1(groups, parents) {
      this._groups = groups;
      this._parents = parents;
    }

    function selection_selection$1() {
      return this;
    }

    Selection$1.prototype = {
      constructor: Selection$1,
      select: selection_select$1,
      selectAll: selection_selectAll$1,
      selectChild: selection_selectChild$1,
      selectChildren: selection_selectChildren$1,
      filter: selection_filter$1,
      data: selection_data$1,
      enter: selection_enter$1,
      exit: selection_exit$1,
      join: selection_join$1,
      merge: selection_merge$1,
      selection: selection_selection$1,
      order: selection_order$1,
      sort: selection_sort$1,
      call: selection_call$1,
      nodes: selection_nodes$1,
      node: selection_node$1,
      size: selection_size$1,
      empty: selection_empty$1,
      each: selection_each$1,
      attr: selection_attr$1,
      style: selection_style$1,
      property: selection_property$1,
      classed: selection_classed$1,
      text: selection_text$1,
      html: selection_html$1,
      raise: selection_raise$1,
      lower: selection_lower$1,
      append: selection_append$1,
      insert: selection_insert$1,
      remove: selection_remove$1,
      clone: selection_clone$1,
      datum: selection_datum$1,
      on: selection_on$1,
      dispatch: selection_dispatch$1,
      [Symbol.iterator]: selection_iterator$1
    };

    function select$1(selector) {
      return typeof selector === "string"
          ? new Selection$1([[document.querySelector(selector)]], [document.documentElement])
          : new Selection$1([[selector]], root$1);
    }

    function sourceEvent(event) {
      let sourceEvent;
      while (sourceEvent = event.sourceEvent) event = sourceEvent;
      return event;
    }

    function pointer(event, node) {
      event = sourceEvent(event);
      if (node === undefined) node = event.currentTarget;
      if (node) {
        var svg = node.ownerSVGElement || node;
        if (svg.createSVGPoint) {
          var point = svg.createSVGPoint();
          point.x = event.clientX, point.y = event.clientY;
          point = point.matrixTransform(node.getScreenCTM().inverse());
          return [point.x, point.y];
        }
        if (node.getBoundingClientRect) {
          var rect = node.getBoundingClientRect();
          return [event.clientX - rect.left - node.clientLeft, event.clientY - rect.top - node.clientTop];
        }
      }
      return [event.pageX, event.pageY];
    }

    // These are typically used in conjunction with noevent to ensure that we can
    // preventDefault on the event.
    const nonpassive = {passive: false};
    const nonpassivecapture = {capture: true, passive: false};

    function nopropagation(event) {
      event.stopImmediatePropagation();
    }

    function noevent(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }

    function nodrag(view) {
      var root = view.document.documentElement,
          selection = select$1(view).on("dragstart.drag", noevent, nonpassivecapture);
      if ("onselectstart" in root) {
        selection.on("selectstart.drag", noevent, nonpassivecapture);
      } else {
        root.__noselect = root.style.MozUserSelect;
        root.style.MozUserSelect = "none";
      }
    }

    function yesdrag(view, noclick) {
      var root = view.document.documentElement,
          selection = select$1(view).on("dragstart.drag", null);
      if (noclick) {
        selection.on("click.drag", noevent, nonpassivecapture);
        setTimeout(function() { selection.on("click.drag", null); }, 0);
      }
      if ("onselectstart" in root) {
        selection.on("selectstart.drag", null);
      } else {
        root.style.MozUserSelect = root.__noselect;
        delete root.__noselect;
      }
    }

    var constant$1 = x => () => x;

    function DragEvent(type, {
      sourceEvent,
      subject,
      target,
      identifier,
      active,
      x, y, dx, dy,
      dispatch
    }) {
      Object.defineProperties(this, {
        type: {value: type, enumerable: true, configurable: true},
        sourceEvent: {value: sourceEvent, enumerable: true, configurable: true},
        subject: {value: subject, enumerable: true, configurable: true},
        target: {value: target, enumerable: true, configurable: true},
        identifier: {value: identifier, enumerable: true, configurable: true},
        active: {value: active, enumerable: true, configurable: true},
        x: {value: x, enumerable: true, configurable: true},
        y: {value: y, enumerable: true, configurable: true},
        dx: {value: dx, enumerable: true, configurable: true},
        dy: {value: dy, enumerable: true, configurable: true},
        _: {value: dispatch}
      });
    }

    DragEvent.prototype.on = function() {
      var value = this._.on.apply(this._, arguments);
      return value === this._ ? this : value;
    };

    // Ignore right-click, since that should open the context menu.
    function defaultFilter(event) {
      return !event.ctrlKey && !event.button;
    }

    function defaultContainer() {
      return this.parentNode;
    }

    function defaultSubject(event, d) {
      return d == null ? {x: event.x, y: event.y} : d;
    }

    function defaultTouchable() {
      return navigator.maxTouchPoints || ("ontouchstart" in this);
    }

    function drag() {
      var filter = defaultFilter,
          container = defaultContainer,
          subject = defaultSubject,
          touchable = defaultTouchable,
          gestures = {},
          listeners = dispatch("start", "drag", "end"),
          active = 0,
          mousedownx,
          mousedowny,
          mousemoving,
          touchending,
          clickDistance2 = 0;

      function drag(selection) {
        selection
            .on("mousedown.drag", mousedowned)
          .filter(touchable)
            .on("touchstart.drag", touchstarted)
            .on("touchmove.drag", touchmoved, nonpassive)
            .on("touchend.drag touchcancel.drag", touchended)
            .style("touch-action", "none")
            .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
      }

      function mousedowned(event, d) {
        if (touchending || !filter.call(this, event, d)) return;
        var gesture = beforestart(this, container.call(this, event, d), event, d, "mouse");
        if (!gesture) return;
        select$1(event.view)
          .on("mousemove.drag", mousemoved, nonpassivecapture)
          .on("mouseup.drag", mouseupped, nonpassivecapture);
        nodrag(event.view);
        nopropagation(event);
        mousemoving = false;
        mousedownx = event.clientX;
        mousedowny = event.clientY;
        gesture("start", event);
      }

      function mousemoved(event) {
        noevent(event);
        if (!mousemoving) {
          var dx = event.clientX - mousedownx, dy = event.clientY - mousedowny;
          mousemoving = dx * dx + dy * dy > clickDistance2;
        }
        gestures.mouse("drag", event);
      }

      function mouseupped(event) {
        select$1(event.view).on("mousemove.drag mouseup.drag", null);
        yesdrag(event.view, mousemoving);
        noevent(event);
        gestures.mouse("end", event);
      }

      function touchstarted(event, d) {
        if (!filter.call(this, event, d)) return;
        var touches = event.changedTouches,
            c = container.call(this, event, d),
            n = touches.length, i, gesture;

        for (i = 0; i < n; ++i) {
          if (gesture = beforestart(this, c, event, d, touches[i].identifier, touches[i])) {
            nopropagation(event);
            gesture("start", event, touches[i]);
          }
        }
      }

      function touchmoved(event) {
        var touches = event.changedTouches,
            n = touches.length, i, gesture;

        for (i = 0; i < n; ++i) {
          if (gesture = gestures[touches[i].identifier]) {
            noevent(event);
            gesture("drag", event, touches[i]);
          }
        }
      }

      function touchended(event) {
        var touches = event.changedTouches,
            n = touches.length, i, gesture;

        if (touchending) clearTimeout(touchending);
        touchending = setTimeout(function() { touchending = null; }, 500); // Ghost clicks are delayed!
        for (i = 0; i < n; ++i) {
          if (gesture = gestures[touches[i].identifier]) {
            nopropagation(event);
            gesture("end", event, touches[i]);
          }
        }
      }

      function beforestart(that, container, event, d, identifier, touch) {
        var dispatch = listeners.copy(),
            p = pointer(touch || event, container), dx, dy,
            s;

        if ((s = subject.call(that, new DragEvent("beforestart", {
            sourceEvent: event,
            target: drag,
            identifier,
            active,
            x: p[0],
            y: p[1],
            dx: 0,
            dy: 0,
            dispatch
          }), d)) == null) return;

        dx = s.x - p[0] || 0;
        dy = s.y - p[1] || 0;

        return function gesture(type, event, touch) {
          var p0 = p, n;
          switch (type) {
            case "start": gestures[identifier] = gesture, n = active++; break;
            case "end": delete gestures[identifier], --active; // falls through
            case "drag": p = pointer(touch || event, container), n = active; break;
          }
          dispatch.call(
            type,
            that,
            new DragEvent(type, {
              sourceEvent: event,
              subject: s,
              target: drag,
              identifier,
              active: n,
              x: p[0] + dx,
              y: p[1] + dy,
              dx: p[0] - p0[0],
              dy: p[1] - p0[1],
              dispatch
            }),
            d
          );
        };
      }

      drag.filter = function(_) {
        return arguments.length ? (filter = typeof _ === "function" ? _ : constant$1(!!_), drag) : filter;
      };

      drag.container = function(_) {
        return arguments.length ? (container = typeof _ === "function" ? _ : constant$1(_), drag) : container;
      };

      drag.subject = function(_) {
        return arguments.length ? (subject = typeof _ === "function" ? _ : constant$1(_), drag) : subject;
      };

      drag.touchable = function(_) {
        return arguments.length ? (touchable = typeof _ === "function" ? _ : constant$1(!!_), drag) : touchable;
      };

      drag.on = function() {
        var value = listeners.on.apply(listeners, arguments);
        return value === listeners ? drag : value;
      };

      drag.clickDistance = function(_) {
        return arguments.length ? (clickDistance2 = (_ = +_) * _, drag) : Math.sqrt(clickDistance2);
      };

      return drag;
    }

    var xhtml = "http://www.w3.org/1999/xhtml";

    var namespaces = {
      svg: "http://www.w3.org/2000/svg",
      xhtml: xhtml,
      xlink: "http://www.w3.org/1999/xlink",
      xml: "http://www.w3.org/XML/1998/namespace",
      xmlns: "http://www.w3.org/2000/xmlns/"
    };

    function namespace(name) {
      var prefix = name += "", i = prefix.indexOf(":");
      if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
      return namespaces.hasOwnProperty(prefix) ? {space: namespaces[prefix], local: name} : name; // eslint-disable-line no-prototype-builtins
    }

    function creatorInherit(name) {
      return function() {
        var document = this.ownerDocument,
            uri = this.namespaceURI;
        return uri === xhtml && document.documentElement.namespaceURI === xhtml
            ? document.createElement(name)
            : document.createElementNS(uri, name);
      };
    }

    function creatorFixed(fullname) {
      return function() {
        return this.ownerDocument.createElementNS(fullname.space, fullname.local);
      };
    }

    function creator(name) {
      var fullname = namespace(name);
      return (fullname.local
          ? creatorFixed
          : creatorInherit)(fullname);
    }

    function none() {}

    function selector(selector) {
      return selector == null ? none : function() {
        return this.querySelector(selector);
      };
    }

    function selection_select(select) {
      if (typeof select !== "function") select = selector(select);

      for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
          if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
            if ("__data__" in node) subnode.__data__ = node.__data__;
            subgroup[i] = subnode;
          }
        }
      }

      return new Selection(subgroups, this._parents);
    }

    function array(x) {
      return typeof x === "object" && "length" in x
        ? x // Array, TypedArray, NodeList, array-like
        : Array.from(x); // Map, Set, iterable, string, or anything else
    }

    function empty() {
      return [];
    }

    function selectorAll(selector) {
      return selector == null ? empty : function() {
        return this.querySelectorAll(selector);
      };
    }

    function arrayAll(select) {
      return function() {
        var group = select.apply(this, arguments);
        return group == null ? [] : array(group);
      };
    }

    function selection_selectAll(select) {
      if (typeof select === "function") select = arrayAll(select);
      else select = selectorAll(select);

      for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
          if (node = group[i]) {
            subgroups.push(select.call(node, node.__data__, i, group));
            parents.push(node);
          }
        }
      }

      return new Selection(subgroups, parents);
    }

    function matcher(selector) {
      return function() {
        return this.matches(selector);
      };
    }

    function childMatcher(selector) {
      return function(node) {
        return node.matches(selector);
      };
    }

    var find = Array.prototype.find;

    function childFind(match) {
      return function() {
        return find.call(this.children, match);
      };
    }

    function childFirst() {
      return this.firstElementChild;
    }

    function selection_selectChild(match) {
      return this.select(match == null ? childFirst
          : childFind(typeof match === "function" ? match : childMatcher(match)));
    }

    var filter = Array.prototype.filter;

    function children() {
      return this.children;
    }

    function childrenFilter(match) {
      return function() {
        return filter.call(this.children, match);
      };
    }

    function selection_selectChildren(match) {
      return this.selectAll(match == null ? children
          : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
    }

    function selection_filter(match) {
      if (typeof match !== "function") match = matcher(match);

      for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
          if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
            subgroup.push(node);
          }
        }
      }

      return new Selection(subgroups, this._parents);
    }

    function sparse(update) {
      return new Array(update.length);
    }

    function selection_enter() {
      return new Selection(this._enter || this._groups.map(sparse), this._parents);
    }

    function EnterNode(parent, datum) {
      this.ownerDocument = parent.ownerDocument;
      this.namespaceURI = parent.namespaceURI;
      this._next = null;
      this._parent = parent;
      this.__data__ = datum;
    }

    EnterNode.prototype = {
      constructor: EnterNode,
      appendChild: function(child) { return this._parent.insertBefore(child, this._next); },
      insertBefore: function(child, next) { return this._parent.insertBefore(child, next); },
      querySelector: function(selector) { return this._parent.querySelector(selector); },
      querySelectorAll: function(selector) { return this._parent.querySelectorAll(selector); }
    };

    function constant(x) {
      return function() {
        return x;
      };
    }

    function bindIndex(parent, group, enter, update, exit, data) {
      var i = 0,
          node,
          groupLength = group.length,
          dataLength = data.length;

      // Put any non-null nodes that fit into update.
      // Put any null nodes into enter.
      // Put any remaining data into enter.
      for (; i < dataLength; ++i) {
        if (node = group[i]) {
          node.__data__ = data[i];
          update[i] = node;
        } else {
          enter[i] = new EnterNode(parent, data[i]);
        }
      }

      // Put any non-null nodes that don’t fit into exit.
      for (; i < groupLength; ++i) {
        if (node = group[i]) {
          exit[i] = node;
        }
      }
    }

    function bindKey(parent, group, enter, update, exit, data, key) {
      var i,
          node,
          nodeByKeyValue = new Map,
          groupLength = group.length,
          dataLength = data.length,
          keyValues = new Array(groupLength),
          keyValue;

      // Compute the key for each node.
      // If multiple nodes have the same key, the duplicates are added to exit.
      for (i = 0; i < groupLength; ++i) {
        if (node = group[i]) {
          keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
          if (nodeByKeyValue.has(keyValue)) {
            exit[i] = node;
          } else {
            nodeByKeyValue.set(keyValue, node);
          }
        }
      }

      // Compute the key for each datum.
      // If there a node associated with this key, join and add it to update.
      // If there is not (or the key is a duplicate), add it to enter.
      for (i = 0; i < dataLength; ++i) {
        keyValue = key.call(parent, data[i], i, data) + "";
        if (node = nodeByKeyValue.get(keyValue)) {
          update[i] = node;
          node.__data__ = data[i];
          nodeByKeyValue.delete(keyValue);
        } else {
          enter[i] = new EnterNode(parent, data[i]);
        }
      }

      // Add any remaining nodes that were not bound to data to exit.
      for (i = 0; i < groupLength; ++i) {
        if ((node = group[i]) && (nodeByKeyValue.get(keyValues[i]) === node)) {
          exit[i] = node;
        }
      }
    }

    function datum(node) {
      return node.__data__;
    }

    function selection_data(value, key) {
      if (!arguments.length) return Array.from(this, datum);

      var bind = key ? bindKey : bindIndex,
          parents = this._parents,
          groups = this._groups;

      if (typeof value !== "function") value = constant(value);

      for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
        var parent = parents[j],
            group = groups[j],
            groupLength = group.length,
            data = array(value.call(parent, parent && parent.__data__, j, parents)),
            dataLength = data.length,
            enterGroup = enter[j] = new Array(dataLength),
            updateGroup = update[j] = new Array(dataLength),
            exitGroup = exit[j] = new Array(groupLength);

        bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);

        // Now connect the enter nodes to their following update node, such that
        // appendChild can insert the materialized enter node before this node,
        // rather than at the end of the parent node.
        for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
          if (previous = enterGroup[i0]) {
            if (i0 >= i1) i1 = i0 + 1;
            while (!(next = updateGroup[i1]) && ++i1 < dataLength);
            previous._next = next || null;
          }
        }
      }

      update = new Selection(update, parents);
      update._enter = enter;
      update._exit = exit;
      return update;
    }

    function selection_exit() {
      return new Selection(this._exit || this._groups.map(sparse), this._parents);
    }

    function selection_join(onenter, onupdate, onexit) {
      var enter = this.enter(), update = this, exit = this.exit();
      enter = typeof onenter === "function" ? onenter(enter) : enter.append(onenter + "");
      if (onupdate != null) update = onupdate(update);
      if (onexit == null) exit.remove(); else onexit(exit);
      return enter && update ? enter.merge(update).order() : update;
    }

    function selection_merge(selection) {
      if (!(selection instanceof Selection)) throw new Error("invalid merge");

      for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
        for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
          if (node = group0[i] || group1[i]) {
            merge[i] = node;
          }
        }
      }

      for (; j < m0; ++j) {
        merges[j] = groups0[j];
      }

      return new Selection(merges, this._parents);
    }

    function selection_order() {

      for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
        for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
          if (node = group[i]) {
            if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
            next = node;
          }
        }
      }

      return this;
    }

    function selection_sort(compare) {
      if (!compare) compare = ascending;

      function compareNode(a, b) {
        return a && b ? compare(a.__data__, b.__data__) : !a - !b;
      }

      for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
        for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
          if (node = group[i]) {
            sortgroup[i] = node;
          }
        }
        sortgroup.sort(compareNode);
      }

      return new Selection(sortgroups, this._parents).order();
    }

    function ascending(a, b) {
      return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
    }

    function selection_call() {
      var callback = arguments[0];
      arguments[0] = this;
      callback.apply(null, arguments);
      return this;
    }

    function selection_nodes() {
      return Array.from(this);
    }

    function selection_node() {

      for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
        for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
          var node = group[i];
          if (node) return node;
        }
      }

      return null;
    }

    function selection_size() {
      let size = 0;
      for (const node of this) ++size; // eslint-disable-line no-unused-vars
      return size;
    }

    function selection_empty() {
      return !this.node();
    }

    function selection_each(callback) {

      for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
        for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
          if (node = group[i]) callback.call(node, node.__data__, i, group);
        }
      }

      return this;
    }

    function attrRemove(name) {
      return function() {
        this.removeAttribute(name);
      };
    }

    function attrRemoveNS(fullname) {
      return function() {
        this.removeAttributeNS(fullname.space, fullname.local);
      };
    }

    function attrConstant(name, value) {
      return function() {
        this.setAttribute(name, value);
      };
    }

    function attrConstantNS(fullname, value) {
      return function() {
        this.setAttributeNS(fullname.space, fullname.local, value);
      };
    }

    function attrFunction(name, value) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) this.removeAttribute(name);
        else this.setAttribute(name, v);
      };
    }

    function attrFunctionNS(fullname, value) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
        else this.setAttributeNS(fullname.space, fullname.local, v);
      };
    }

    function selection_attr(name, value) {
      var fullname = namespace(name);

      if (arguments.length < 2) {
        var node = this.node();
        return fullname.local
            ? node.getAttributeNS(fullname.space, fullname.local)
            : node.getAttribute(fullname);
      }

      return this.each((value == null
          ? (fullname.local ? attrRemoveNS : attrRemove) : (typeof value === "function"
          ? (fullname.local ? attrFunctionNS : attrFunction)
          : (fullname.local ? attrConstantNS : attrConstant)))(fullname, value));
    }

    function defaultView(node) {
      return (node.ownerDocument && node.ownerDocument.defaultView) // node is a Node
          || (node.document && node) // node is a Window
          || node.defaultView; // node is a Document
    }

    function styleRemove(name) {
      return function() {
        this.style.removeProperty(name);
      };
    }

    function styleConstant(name, value, priority) {
      return function() {
        this.style.setProperty(name, value, priority);
      };
    }

    function styleFunction(name, value, priority) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) this.style.removeProperty(name);
        else this.style.setProperty(name, v, priority);
      };
    }

    function selection_style(name, value, priority) {
      return arguments.length > 1
          ? this.each((value == null
                ? styleRemove : typeof value === "function"
                ? styleFunction
                : styleConstant)(name, value, priority == null ? "" : priority))
          : styleValue(this.node(), name);
    }

    function styleValue(node, name) {
      return node.style.getPropertyValue(name)
          || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
    }

    function propertyRemove(name) {
      return function() {
        delete this[name];
      };
    }

    function propertyConstant(name, value) {
      return function() {
        this[name] = value;
      };
    }

    function propertyFunction(name, value) {
      return function() {
        var v = value.apply(this, arguments);
        if (v == null) delete this[name];
        else this[name] = v;
      };
    }

    function selection_property(name, value) {
      return arguments.length > 1
          ? this.each((value == null
              ? propertyRemove : typeof value === "function"
              ? propertyFunction
              : propertyConstant)(name, value))
          : this.node()[name];
    }

    function classArray(string) {
      return string.trim().split(/^|\s+/);
    }

    function classList(node) {
      return node.classList || new ClassList(node);
    }

    function ClassList(node) {
      this._node = node;
      this._names = classArray(node.getAttribute("class") || "");
    }

    ClassList.prototype = {
      add: function(name) {
        var i = this._names.indexOf(name);
        if (i < 0) {
          this._names.push(name);
          this._node.setAttribute("class", this._names.join(" "));
        }
      },
      remove: function(name) {
        var i = this._names.indexOf(name);
        if (i >= 0) {
          this._names.splice(i, 1);
          this._node.setAttribute("class", this._names.join(" "));
        }
      },
      contains: function(name) {
        return this._names.indexOf(name) >= 0;
      }
    };

    function classedAdd(node, names) {
      var list = classList(node), i = -1, n = names.length;
      while (++i < n) list.add(names[i]);
    }

    function classedRemove(node, names) {
      var list = classList(node), i = -1, n = names.length;
      while (++i < n) list.remove(names[i]);
    }

    function classedTrue(names) {
      return function() {
        classedAdd(this, names);
      };
    }

    function classedFalse(names) {
      return function() {
        classedRemove(this, names);
      };
    }

    function classedFunction(names, value) {
      return function() {
        (value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
      };
    }

    function selection_classed(name, value) {
      var names = classArray(name + "");

      if (arguments.length < 2) {
        var list = classList(this.node()), i = -1, n = names.length;
        while (++i < n) if (!list.contains(names[i])) return false;
        return true;
      }

      return this.each((typeof value === "function"
          ? classedFunction : value
          ? classedTrue
          : classedFalse)(names, value));
    }

    function textRemove() {
      this.textContent = "";
    }

    function textConstant(value) {
      return function() {
        this.textContent = value;
      };
    }

    function textFunction(value) {
      return function() {
        var v = value.apply(this, arguments);
        this.textContent = v == null ? "" : v;
      };
    }

    function selection_text(value) {
      return arguments.length
          ? this.each(value == null
              ? textRemove : (typeof value === "function"
              ? textFunction
              : textConstant)(value))
          : this.node().textContent;
    }

    function htmlRemove() {
      this.innerHTML = "";
    }

    function htmlConstant(value) {
      return function() {
        this.innerHTML = value;
      };
    }

    function htmlFunction(value) {
      return function() {
        var v = value.apply(this, arguments);
        this.innerHTML = v == null ? "" : v;
      };
    }

    function selection_html(value) {
      return arguments.length
          ? this.each(value == null
              ? htmlRemove : (typeof value === "function"
              ? htmlFunction
              : htmlConstant)(value))
          : this.node().innerHTML;
    }

    function raise() {
      if (this.nextSibling) this.parentNode.appendChild(this);
    }

    function selection_raise() {
      return this.each(raise);
    }

    function lower() {
      if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
    }

    function selection_lower() {
      return this.each(lower);
    }

    function selection_append(name) {
      var create = typeof name === "function" ? name : creator(name);
      return this.select(function() {
        return this.appendChild(create.apply(this, arguments));
      });
    }

    function constantNull() {
      return null;
    }

    function selection_insert(name, before) {
      var create = typeof name === "function" ? name : creator(name),
          select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
      return this.select(function() {
        return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
      });
    }

    function remove() {
      var parent = this.parentNode;
      if (parent) parent.removeChild(this);
    }

    function selection_remove() {
      return this.each(remove);
    }

    function selection_cloneShallow() {
      var clone = this.cloneNode(false), parent = this.parentNode;
      return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
    }

    function selection_cloneDeep() {
      var clone = this.cloneNode(true), parent = this.parentNode;
      return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
    }

    function selection_clone(deep) {
      return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
    }

    function selection_datum(value) {
      return arguments.length
          ? this.property("__data__", value)
          : this.node().__data__;
    }

    function contextListener(listener) {
      return function(event) {
        listener.call(this, event, this.__data__);
      };
    }

    function parseTypenames(typenames) {
      return typenames.trim().split(/^|\s+/).map(function(t) {
        var name = "", i = t.indexOf(".");
        if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
        return {type: t, name: name};
      });
    }

    function onRemove(typename) {
      return function() {
        var on = this.__on;
        if (!on) return;
        for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
          if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
            this.removeEventListener(o.type, o.listener, o.options);
          } else {
            on[++i] = o;
          }
        }
        if (++i) on.length = i;
        else delete this.__on;
      };
    }

    function onAdd(typename, value, options) {
      return function() {
        var on = this.__on, o, listener = contextListener(value);
        if (on) for (var j = 0, m = on.length; j < m; ++j) {
          if ((o = on[j]).type === typename.type && o.name === typename.name) {
            this.removeEventListener(o.type, o.listener, o.options);
            this.addEventListener(o.type, o.listener = listener, o.options = options);
            o.value = value;
            return;
          }
        }
        this.addEventListener(typename.type, listener, options);
        o = {type: typename.type, name: typename.name, value: value, listener: listener, options: options};
        if (!on) this.__on = [o];
        else on.push(o);
      };
    }

    function selection_on(typename, value, options) {
      var typenames = parseTypenames(typename + ""), i, n = typenames.length, t;

      if (arguments.length < 2) {
        var on = this.node().__on;
        if (on) for (var j = 0, m = on.length, o; j < m; ++j) {
          for (i = 0, o = on[j]; i < n; ++i) {
            if ((t = typenames[i]).type === o.type && t.name === o.name) {
              return o.value;
            }
          }
        }
        return;
      }

      on = value ? onAdd : onRemove;
      for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
      return this;
    }

    function dispatchEvent(node, type, params) {
      var window = defaultView(node),
          event = window.CustomEvent;

      if (typeof event === "function") {
        event = new event(type, params);
      } else {
        event = window.document.createEvent("Event");
        if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
        else event.initEvent(type, false, false);
      }

      node.dispatchEvent(event);
    }

    function dispatchConstant(type, params) {
      return function() {
        return dispatchEvent(this, type, params);
      };
    }

    function dispatchFunction(type, params) {
      return function() {
        return dispatchEvent(this, type, params.apply(this, arguments));
      };
    }

    function selection_dispatch(type, params) {
      return this.each((typeof params === "function"
          ? dispatchFunction
          : dispatchConstant)(type, params));
    }

    function* selection_iterator() {
      for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
        for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
          if (node = group[i]) yield node;
        }
      }
    }

    var root = [null];

    function Selection(groups, parents) {
      this._groups = groups;
      this._parents = parents;
    }

    function selection_selection() {
      return this;
    }

    Selection.prototype = {
      constructor: Selection,
      select: selection_select,
      selectAll: selection_selectAll,
      selectChild: selection_selectChild,
      selectChildren: selection_selectChildren,
      filter: selection_filter,
      data: selection_data,
      enter: selection_enter,
      exit: selection_exit,
      join: selection_join,
      merge: selection_merge,
      selection: selection_selection,
      order: selection_order,
      sort: selection_sort,
      call: selection_call,
      nodes: selection_nodes,
      node: selection_node,
      size: selection_size,
      empty: selection_empty,
      each: selection_each,
      attr: selection_attr,
      style: selection_style,
      property: selection_property,
      classed: selection_classed,
      text: selection_text,
      html: selection_html,
      raise: selection_raise,
      lower: selection_lower,
      append: selection_append,
      insert: selection_insert,
      remove: selection_remove,
      clone: selection_clone,
      datum: selection_datum,
      on: selection_on,
      dispatch: selection_dispatch,
      [Symbol.iterator]: selection_iterator
    };

    function select(selector) {
      return typeof selector === "string"
          ? new Selection([[document.querySelector(selector)]], [document.documentElement])
          : new Selection([[selector]], root);
    }

    function draw(node, { delay = 0, speed, duration, easing = cubicInOut } = {}) {
        const len = node.getTotalLength();
        if (duration === undefined) {
            if (speed === undefined) {
                duration = 800;
            }
            else {
                duration = len / speed;
            }
        }
        else if (typeof duration === 'function') {
            duration = duration(len);
        }
        return {
            delay,
            duration,
            easing,
            css: (t, u) => `stroke-dasharray: ${t * len} ${u * len}`
        };
    }

    /* src/components/Map.svelte generated by Svelte v3.38.2 */

    const file$1 = "src/components/Map.svelte";

    function get_each_context$1(ctx, list, i) {
    	const child_ctx = ctx.slice();
    	child_ctx[27] = list[i];
    	return child_ctx;
    }

    // (136:2) {#if width && height}
    function create_if_block$1(ctx) {
    	let svg;
    	let circle;
    	let circle_cx_value;
    	let circle_cy_value;
    	let path_1;
    	let path_1_d_value;
    	let mounted;
    	let dispose;
    	let each_value = /*countries*/ ctx[1];
    	validate_each_argument(each_value);
    	let each_blocks = [];

    	for (let i = 0; i < each_value.length; i += 1) {
    		each_blocks[i] = create_each_block$1(get_each_context$1(ctx, each_value, i));
    	}

    	let if_block = /*$hoveredCountry*/ ctx[2] && create_if_block_1$1(ctx);

    	const block = {
    		c: function create() {
    			svg = svg_element("svg");
    			circle = svg_element("circle");

    			for (let i = 0; i < each_blocks.length; i += 1) {
    				each_blocks[i].c();
    			}

    			path_1 = svg_element("path");
    			if (if_block) if_block.c();
    			attr_dev(circle, "fill", WATER_COLOR);
    			attr_dev(circle, "stroke", "none");
    			attr_dev(circle, "cx", circle_cx_value = /*width*/ ctx[0] / 2);
    			attr_dev(circle, "cy", circle_cy_value = /*height*/ ctx[5] / 2);
    			attr_dev(circle, "r", /*initialScale*/ ctx[7]);
    			add_location(circle, file$1, 138, 6, 4071);
    			attr_dev(path_1, "class", "border svelte-1am3h7z");
    			attr_dev(path_1, "fill", "none");
    			attr_dev(path_1, "stroke-width", "1");
    			attr_dev(path_1, "stroke", BORDER_COLOR);
    			attr_dev(path_1, "opacity", ".25");
    			attr_dev(path_1, "d", path_1_d_value = /*path*/ ctx[6](/*borders*/ ctx[11]));
    			add_location(path_1, file$1, 166, 6, 4774);
    			attr_dev(svg, "width", /*width*/ ctx[0]);
    			attr_dev(svg, "height", /*height*/ ctx[5]);
    			toggle_class(svg, "dragging", /*dragging*/ ctx[4]);
    			add_location(svg, file$1, 136, 4, 3988);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, svg, anchor);
    			append_dev(svg, circle);

    			for (let i = 0; i < each_blocks.length; i += 1) {
    				each_blocks[i].m(svg, null);
    			}

    			append_dev(svg, path_1);
    			if (if_block) if_block.m(svg, null);
    			/*svg_binding*/ ctx[24](svg);

    			if (!mounted) {
    				dispose = listen_dev(circle, "click", /*click_handler*/ ctx[20], false, false, false);
    				mounted = true;
    			}
    		},
    		p: function update(ctx, dirty) {
    			if (dirty & /*width*/ 1 && circle_cx_value !== (circle_cx_value = /*width*/ ctx[0] / 2)) {
    				attr_dev(circle, "cx", circle_cx_value);
    			}

    			if (dirty & /*height*/ 32 && circle_cy_value !== (circle_cy_value = /*height*/ ctx[5] / 2)) {
    				attr_dev(circle, "cy", circle_cy_value);
    			}

    			if (dirty & /*initialScale*/ 128) {
    				attr_dev(circle, "r", /*initialScale*/ ctx[7]);
    			}

    			if (dirty & /*currentCountries, getNameFromData, countries, ACCENT_COLOR, path, hoveredCountry*/ 4418) {
    				each_value = /*countries*/ ctx[1];
    				validate_each_argument(each_value);
    				let i;

    				for (i = 0; i < each_value.length; i += 1) {
    					const child_ctx = get_each_context$1(ctx, each_value, i);

    					if (each_blocks[i]) {
    						each_blocks[i].p(child_ctx, dirty);
    					} else {
    						each_blocks[i] = create_each_block$1(child_ctx);
    						each_blocks[i].c();
    						each_blocks[i].m(svg, path_1);
    					}
    				}

    				for (; i < each_blocks.length; i += 1) {
    					each_blocks[i].d(1);
    				}

    				each_blocks.length = each_value.length;
    			}

    			if (dirty & /*path*/ 64 && path_1_d_value !== (path_1_d_value = /*path*/ ctx[6](/*borders*/ ctx[11]))) {
    				attr_dev(path_1, "d", path_1_d_value);
    			}

    			if (/*$hoveredCountry*/ ctx[2]) {
    				if (if_block) {
    					if_block.p(ctx, dirty);

    					if (dirty & /*$hoveredCountry*/ 4) {
    						transition_in(if_block, 1);
    					}
    				} else {
    					if_block = create_if_block_1$1(ctx);
    					if_block.c();
    					transition_in(if_block, 1);
    					if_block.m(svg, null);
    				}
    			} else if (if_block) {
    				if_block.d(1);
    				if_block = null;
    			}

    			if (dirty & /*width*/ 1) {
    				attr_dev(svg, "width", /*width*/ ctx[0]);
    			}

    			if (dirty & /*height*/ 32) {
    				attr_dev(svg, "height", /*height*/ ctx[5]);
    			}

    			if (dirty & /*dragging*/ 16) {
    				toggle_class(svg, "dragging", /*dragging*/ ctx[4]);
    			}
    		},
    		i: function intro(local) {
    			transition_in(if_block);
    		},
    		o: noop$2,
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(svg);
    			destroy_each(each_blocks, detaching);
    			if (if_block) if_block.d();
    			/*svg_binding*/ ctx[24](null);
    			mounted = false;
    			dispose();
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block$1.name,
    		type: "if",
    		source: "(136:2) {#if width && height}",
    		ctx
    	});

    	return block;
    }

    // (151:6) {#each countries as country}
    function create_each_block$1(ctx) {
    	let path_1;
    	let path_1_fill_value;
    	let path_1_d_value;
    	let mounted;
    	let dispose;

    	function click_handler_1() {
    		return /*click_handler_1*/ ctx[21](/*country*/ ctx[27]);
    	}

    	const block = {
    		c: function create() {
    			path_1 = svg_element("path");
    			attr_dev(path_1, "class", "country svelte-1am3h7z");

    			attr_dev(path_1, "fill", path_1_fill_value = /*currentCountries*/ ctx[8].includes(/*getNameFromData*/ ctx[12](/*country*/ ctx[27]))
    			? ACCENT_COLOR
    			: "#373737");

    			attr_dev(path_1, "d", path_1_d_value = /*path*/ ctx[6](/*country*/ ctx[27]));
    			add_location(path_1, file$1, 151, 8, 4351);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, path_1, anchor);

    			if (!mounted) {
    				dispose = listen_dev(path_1, "click", click_handler_1, false, false, false);
    				mounted = true;
    			}
    		},
    		p: function update(new_ctx, dirty) {
    			ctx = new_ctx;

    			if (dirty & /*currentCountries, countries*/ 258 && path_1_fill_value !== (path_1_fill_value = /*currentCountries*/ ctx[8].includes(/*getNameFromData*/ ctx[12](/*country*/ ctx[27]))
    			? ACCENT_COLOR
    			: "#373737")) {
    				attr_dev(path_1, "fill", path_1_fill_value);
    			}

    			if (dirty & /*path, countries*/ 66 && path_1_d_value !== (path_1_d_value = /*path*/ ctx[6](/*country*/ ctx[27]))) {
    				attr_dev(path_1, "d", path_1_d_value);
    			}
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(path_1);
    			mounted = false;
    			dispose();
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_each_block$1.name,
    		type: "each",
    		source: "(151:6) {#each countries as country}",
    		ctx
    	});

    	return block;
    }

    // (177:6) {#if $hoveredCountry}
    function create_if_block_1$1(ctx) {
    	let previous_key = /*$hoveredCountry*/ ctx[2];
    	let key_block_anchor;
    	let key_block = create_key_block(ctx);

    	const block = {
    		c: function create() {
    			key_block.c();
    			key_block_anchor = empty$2();
    		},
    		m: function mount(target, anchor) {
    			key_block.m(target, anchor);
    			insert_dev(target, key_block_anchor, anchor);
    		},
    		p: function update(ctx, dirty) {
    			if (dirty & /*$hoveredCountry*/ 4 && safe_not_equal(previous_key, previous_key = /*$hoveredCountry*/ ctx[2])) {
    				group_outros();
    				transition_out(key_block, 1, 1, noop$2);
    				check_outros();
    				key_block = create_key_block(ctx);
    				key_block.c();
    				transition_in(key_block);
    				key_block.m(key_block_anchor.parentNode, key_block_anchor);
    			} else {
    				key_block.p(ctx, dirty);
    			}
    		},
    		i: function intro(local) {
    			transition_in(key_block);
    		},
    		o: function outro(local) {
    			transition_out(key_block);
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(key_block_anchor);
    			key_block.d(detaching);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block_1$1.name,
    		type: "if",
    		source: "(177:6) {#if $hoveredCountry}",
    		ctx
    	});

    	return block;
    }

    // (178:8) {#key $hoveredCountry}
    function create_key_block(ctx) {
    	let path_1;
    	let path_1_d_value;
    	let path_1_intro;

    	const block = {
    		c: function create() {
    			path_1 = svg_element("path");

    			attr_dev(path_1, "d", path_1_d_value = /*countries*/ ctx[1].find(/*func*/ ctx[22])
    			? /*path*/ ctx[6](/*countries*/ ctx[1].find(/*func_1*/ ctx[23]))
    			: null);

    			attr_dev(path_1, "fill", "transparent");
    			attr_dev(path_1, "stroke", "#fff");
    			attr_dev(path_1, "stroke-width", "2");
    			attr_dev(path_1, "pointer-events", "none");
    			attr_dev(path_1, "class", "svelte-1am3h7z");
    			add_location(path_1, file$1, 178, 10, 5078);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, path_1, anchor);
    		},
    		p: function update(ctx, dirty) {
    			if (dirty & /*countries, $hoveredCountry, path*/ 70 && path_1_d_value !== (path_1_d_value = /*countries*/ ctx[1].find(/*func*/ ctx[22])
    			? /*path*/ ctx[6](/*countries*/ ctx[1].find(/*func_1*/ ctx[23]))
    			: null)) {
    				attr_dev(path_1, "d", path_1_d_value);
    			}
    		},
    		i: function intro(local) {
    			if (!path_1_intro) {
    				add_render_callback(() => {
    					path_1_intro = create_in_transition(path_1, draw, {});
    					path_1_intro.start();
    				});
    			}
    		},
    		o: noop$2,
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(path_1);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_key_block.name,
    		type: "key",
    		source: "(178:8) {#key $hoveredCountry}",
    		ctx
    	});

    	return block;
    }

    function create_fragment$1(ctx) {
    	let div;
    	let if_block = /*width*/ ctx[0] && /*height*/ ctx[5] && create_if_block$1(ctx);

    	const block = {
    		c: function create() {
    			div = element("div");
    			if (if_block) if_block.c();
    			attr_dev(div, "class", "chart hidden-on-fallbacks svelte-1am3h7z");
    			set_style(div, "width", /*width*/ ctx[0] + "px");
    			attr_dev(div, "aria-hidden", "true");
    			add_location(div, file$1, 130, 0, 3869);
    		},
    		l: function claim(nodes) {
    			throw new Error("options.hydrate only works if the component was compiled with the `hydratable: true` option");
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, div, anchor);
    			if (if_block) if_block.m(div, null);
    		},
    		p: function update(ctx, [dirty]) {
    			if (/*width*/ ctx[0] && /*height*/ ctx[5]) {
    				if (if_block) {
    					if_block.p(ctx, dirty);

    					if (dirty & /*width, height*/ 33) {
    						transition_in(if_block, 1);
    					}
    				} else {
    					if_block = create_if_block$1(ctx);
    					if_block.c();
    					transition_in(if_block, 1);
    					if_block.m(div, null);
    				}
    			} else if (if_block) {
    				if_block.d(1);
    				if_block = null;
    			}

    			if (dirty & /*width*/ 1) {
    				set_style(div, "width", /*width*/ ctx[0] + "px");
    			}
    		},
    		i: function intro(local) {
    			transition_in(if_block);
    		},
    		o: noop$2,
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(div);
    			if (if_block) if_block.d();
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_fragment$1.name,
    		type: "component",
    		source: "",
    		ctx
    	});

    	return block;
    }

    const WATER_COLOR = "#1C1C1C";
    const BORDER_COLOR = "#1C1C1C";
    const ACCENT_COLOR = "#0DCC6C";

    function instance$1($$self, $$props, $$invalidate) {
    	let height;
    	let projection;
    	let path;
    	let initialScale;
    	let panFromBarchart;
    	let currentData;
    	let currentCountries;
    	let $projectionRotateX;
    	let $projectionRotateY;
    	let $hoveredCountry;
    	let $hoveredType;
    	validate_store(hoveredCountry, "hoveredCountry");
    	component_subscribe($$self, hoveredCountry, $$value => $$invalidate(2, $hoveredCountry = $$value));
    	validate_store(hoveredType, "hoveredType");
    	component_subscribe($$self, hoveredType, $$value => $$invalidate(19, $hoveredType = $$value));
    	let { $$slots: slots = {}, $$scope } = $$props;
    	validate_slots("Map", slots, []);
    	let { width } = $$props;
    	let { data } = $$props;

    	// By default, tween duration is 0. This enables the correct drag behavior
    	// When the user pans to a country, we set the duration to be 800 instead
    	const tweenOptions = { duration: 0, easing: circOut };

    	let projectionRotateX = tweened(0, tweenOptions);
    	validate_store(projectionRotateX, "projectionRotateX");
    	component_subscribe($$self, projectionRotateX, value => $$invalidate(15, $projectionRotateX = value));
    	let projectionRotateY = tweened(-30, tweenOptions);
    	validate_store(projectionRotateY, "projectionRotateY");
    	component_subscribe($$self, projectionRotateY, value => $$invalidate(16, $projectionRotateY = value));
    	let countries = topojson.feature(world, world.objects.countries).features;
    	let borders = topojson.mesh(world, world.objects.countries, (a, b) => a !== b);

    	// For each country, append the country name from the countryCodes.json file by looking up the country code.
    	countries.forEach((country, index) => {
    		const name = countryCodes.find(countryCode => countryCode["country-code"] === country.id)?.name;
    		$$invalidate(1, countries[index].name = name, countries);
    	});

    	// UNCOMMENT TO ENABLE DRAGGING
    	let globe;

    	onMount(() => {
    		const element = select(globe);

    		element.call(drag().on("drag", event => {
    			const sensitivity = 70;
    			$$invalidate(4, dragging = true);
    			const rotate = projection.rotate();
    			const k = sensitivity / projection.scale();
    			projectionRotateX.set(rotate[0] + event.dx * k);
    			projectionRotateY.set(rotate[1] - event.dy * k);
    		}).on("end", () => {
    			$$invalidate(4, dragging = false);
    		}));
    	});

    	let dragging = false;

    	// Rotate whenever projection coordinates change; these are tweened
    	// FIXME: Debounce this  to prevent rapid transitions
    	const panToCountry = function (country) {
    		let p = geoCentroid(country);
    		projectionRotateX.set(-p[0], { ...tweenOptions, duration: 800 });
    		projectionRotateY.set(-p[1], { ...tweenOptions, duration: 800 });
    	};

    	const getNameFromData = function (country) {
    		return countryCodes.find(j => +j["country-code"] === +country.id)?.name;
    	};

    	const writable_props = ["width", "data"];

    	Object.keys($$props).forEach(key => {
    		if (!~writable_props.indexOf(key) && key.slice(0, 2) !== "$$") console.warn(`<Map> was created with unknown prop '${key}'`);
    	});

    	const click_handler = () => {
    		hoveredCountry.set(null);
    	};

    	const click_handler_1 = country => {
    		currentCountries.includes(getNameFromData(country))
    		? hoveredCountry.set(getNameFromData(country))
    		: null;
    	};

    	const func = d => d.name === $hoveredCountry;
    	const func_1 = d => d.name === $hoveredCountry;

    	function svg_binding($$value) {
    		binding_callbacks[$$value ? "unshift" : "push"](() => {
    			globe = $$value;
    			$$invalidate(3, globe);
    		});
    	}

    	$$self.$$set = $$props => {
    		if ("width" in $$props) $$invalidate(0, width = $$props.width);
    		if ("data" in $$props) $$invalidate(13, data = $$props.data);
    	};

    	$$self.$capture_state = () => ({
    		geoPath,
    		geoOrthographic,
    		geoCentroid,
    		width,
    		data,
    		hoveredCountry,
    		hoveredType,
    		tweened,
    		circOut,
    		tweenOptions,
    		projectionRotateX,
    		projectionRotateY,
    		WATER_COLOR,
    		BORDER_COLOR,
    		ACCENT_COLOR,
    		world,
    		countryCodes,
    		topojson,
    		countries,
    		borders,
    		globe,
    		drag,
    		select,
    		onMount,
    		draw,
    		dragging,
    		panToCountry,
    		getNameFromData,
    		height,
    		projection,
    		$projectionRotateX,
    		$projectionRotateY,
    		path,
    		initialScale,
    		$hoveredCountry,
    		panFromBarchart,
    		currentData,
    		$hoveredType,
    		currentCountries
    	});

    	$$self.$inject_state = $$props => {
    		if ("width" in $$props) $$invalidate(0, width = $$props.width);
    		if ("data" in $$props) $$invalidate(13, data = $$props.data);
    		if ("projectionRotateX" in $$props) $$invalidate(9, projectionRotateX = $$props.projectionRotateX);
    		if ("projectionRotateY" in $$props) $$invalidate(10, projectionRotateY = $$props.projectionRotateY);
    		if ("countries" in $$props) $$invalidate(1, countries = $$props.countries);
    		if ("borders" in $$props) $$invalidate(11, borders = $$props.borders);
    		if ("globe" in $$props) $$invalidate(3, globe = $$props.globe);
    		if ("dragging" in $$props) $$invalidate(4, dragging = $$props.dragging);
    		if ("height" in $$props) $$invalidate(5, height = $$props.height);
    		if ("projection" in $$props) $$invalidate(14, projection = $$props.projection);
    		if ("path" in $$props) $$invalidate(6, path = $$props.path);
    		if ("initialScale" in $$props) $$invalidate(7, initialScale = $$props.initialScale);
    		if ("panFromBarchart" in $$props) $$invalidate(17, panFromBarchart = $$props.panFromBarchart);
    		if ("currentData" in $$props) $$invalidate(18, currentData = $$props.currentData);
    		if ("currentCountries" in $$props) $$invalidate(8, currentCountries = $$props.currentCountries);
    	};

    	if ($$props && "$$inject" in $$props) {
    		$$self.$inject_state($$props.$$inject);
    	}

    	$$self.$$.update = () => {
    		if ($$self.$$.dirty & /*width*/ 1) {
    			$$invalidate(5, height = width);
    		}

    		if ($$self.$$.dirty & /*width, $projectionRotateX, $projectionRotateY*/ 98305) {
    			$$invalidate(14, projection = geoOrthographic().scale(width / 2).center([0, 0]).rotate([$projectionRotateX, $projectionRotateY]).translate([width / 2, width / 2]));
    		}

    		if ($$self.$$.dirty & /*projection*/ 16384) {
    			$$invalidate(6, path = geoPath().projection(projection));
    		}

    		if ($$self.$$.dirty & /*projection*/ 16384) {
    			$$invalidate(7, initialScale = projection.scale());
    		}

    		if ($$self.$$.dirty & /*$projectionRotateX, $projectionRotateY, projection*/ 114688) {
    			(projection.rotate([$projectionRotateX, $projectionRotateY]));
    		}

    		if ($$self.$$.dirty & /*countries, $hoveredCountry*/ 6) {
    			$$invalidate(17, panFromBarchart = function () {
    				let countryObj = countries.find(d => d.name === $hoveredCountry);
    				panToCountry(countryObj);
    			});
    		}

    		if ($$self.$$.dirty & /*$hoveredCountry, countries, panFromBarchart*/ 131078) {
    			// Whenever tooltipData changes, pan to the selected country
    			($hoveredCountry && countries.find(d => d.name === $hoveredCountry)
    			? panFromBarchart()
    			: null);
    		}

    		if ($$self.$$.dirty & /*$hoveredType, data*/ 532480) {
    			$$invalidate(18, currentData = $hoveredType
    			? data.find(d => d.Type === $hoveredType)
    			: data.find(d => d.Type === "Internet users arrested"));
    		}

    		if ($$self.$$.dirty & /*currentData*/ 262144) {
    			$$invalidate(8, currentCountries = currentData.Countries.filter(d => d.imposed === "Y").map(d => d.name));
    		}
    	};

    	return [
    		width,
    		countries,
    		$hoveredCountry,
    		globe,
    		dragging,
    		height,
    		path,
    		initialScale,
    		currentCountries,
    		projectionRotateX,
    		projectionRotateY,
    		borders,
    		getNameFromData,
    		data,
    		projection,
    		$projectionRotateX,
    		$projectionRotateY,
    		panFromBarchart,
    		currentData,
    		$hoveredType,
    		click_handler,
    		click_handler_1,
    		func,
    		func_1,
    		svg_binding
    	];
    }

    class Map$1 extends SvelteComponentDev {
    	constructor(options) {
    		super(options);
    		init(this, options, instance$1, create_fragment$1, safe_not_equal, { width: 0, data: 13 });

    		dispatch_dev("SvelteRegisterComponent", {
    			component: this,
    			tagName: "Map",
    			options,
    			id: create_fragment$1.name
    		});

    		const { ctx } = this.$$;
    		const props = options.props || {};

    		if (/*width*/ ctx[0] === undefined && !("width" in props)) {
    			console.warn("<Map> was created without expected prop 'width'");
    		}

    		if (/*data*/ ctx[13] === undefined && !("data" in props)) {
    			console.warn("<Map> was created without expected prop 'data'");
    		}
    	}

    	get width() {
    		throw new Error("<Map>: Props cannot be read directly from the component instance unless compiling with 'accessors: true' or '<svelte:options accessors/>'");
    	}

    	set width(value) {
    		throw new Error("<Map>: Props cannot be set directly on the component instance unless compiling with 'accessors: true' or '<svelte:options accessors/>'");
    	}

    	get data() {
    		throw new Error("<Map>: Props cannot be read directly from the component instance unless compiling with 'accessors: true' or '<svelte:options accessors/>'");
    	}

    	set data(value) {
    		throw new Error("<Map>: Props cannot be set directly on the component instance unless compiling with 'accessors: true' or '<svelte:options accessors/>'");
    	}
    }

    var data = [
    	{
    		Type: "Internet users arrested",
    		Countries: [
    			{
    				name: "Azerbaijan",
    				imposed: "Y"
    			},
    			{
    				name: "Bangladesh",
    				imposed: "Y"
    			},
    			{
    				name: "Belarus",
    				imposed: "Y"
    			},
    			{
    				name: "Cuba",
    				imposed: "Y"
    			},
    			{
    				name: "Egypt",
    				imposed: "Y"
    			},
    			{
    				name: "Ethiopia",
    				imposed: "Y"
    			},
    			{
    				name: "India",
    				imposed: "Y"
    			},
    			{
    				name: "Indonesia",
    				imposed: "Y"
    			},
    			{
    				name: "Iran",
    				imposed: "Y"
    			},
    			{
    				name: "Jordan",
    				imposed: "Y"
    			},
    			{
    				name: "Kazakhstan",
    				imposed: "Y"
    			},
    			{
    				name: "Malaysia",
    				imposed: "Y"
    			},
    			{
    				name: "Myanmar",
    				imposed: "Y"
    			},
    			{
    				name: "Nigeria",
    				imposed: "Y"
    			},
    			{
    				name: "Russia",
    				imposed: "Y"
    			},
    			{
    				name: "Sudan",
    				imposed: "Y"
    			},
    			{
    				name: "Thailand",
    				imposed: "Y"
    			},
    			{
    				name: "UAE",
    				imposed: "Y"
    			}
    		]
    	},
    	{
    		Type: "Website blocks",
    		Countries: [
    			{
    				name: "Azerbaijan",
    				imposed: "Y"
    			},
    			{
    				name: "Bangladesh",
    				imposed: "Y"
    			},
    			{
    				name: "Belarus",
    				imposed: "Y"
    			},
    			{
    				name: "Cuba",
    				imposed: "Y"
    			},
    			{
    				name: "Egypt",
    				imposed: "Y"
    			},
    			{
    				name: "Ethiopia",
    				imposed: "N"
    			},
    			{
    				name: "India",
    				imposed: "Y"
    			},
    			{
    				name: "Indonesia",
    				imposed: "Y"
    			},
    			{
    				name: "Iran",
    				imposed: "Y"
    			},
    			{
    				name: "Jordan",
    				imposed: "Y"
    			},
    			{
    				name: "Kazakhstan",
    				imposed: "Y"
    			},
    			{
    				name: "Malaysia",
    				imposed: "Y"
    			},
    			{
    				name: "Myanmar",
    				imposed: "Y"
    			},
    			{
    				name: "Nigeria",
    				imposed: "Y"
    			},
    			{
    				name: "Russia",
    				imposed: "Y"
    			},
    			{
    				name: "Sudan",
    				imposed: "N"
    			},
    			{
    				name: "Thailand",
    				imposed: "Y"
    			},
    			{
    				name: "UAE",
    				imposed: "Y"
    			}
    		]
    	},
    	{
    		Type: "Technical attacks",
    		Countries: [
    			{
    				name: "Azerbaijan",
    				imposed: "Y"
    			},
    			{
    				name: "Bangladesh",
    				imposed: "Y"
    			},
    			{
    				name: "Belarus",
    				imposed: "Y"
    			},
    			{
    				name: "Cuba",
    				imposed: "Y"
    			},
    			{
    				name: "Egypt",
    				imposed: "Y"
    			},
    			{
    				name: "Ethiopia",
    				imposed: "N"
    			},
    			{
    				name: "India",
    				imposed: "N"
    			},
    			{
    				name: "Indonesia",
    				imposed: "Y"
    			},
    			{
    				name: "Iran",
    				imposed: "Y"
    			},
    			{
    				name: "Jordan",
    				imposed: "Y"
    			},
    			{
    				name: "Kazakhstan",
    				imposed: "Y"
    			},
    			{
    				name: "Malaysia",
    				imposed: "Y"
    			},
    			{
    				name: "Myanmar",
    				imposed: "Y"
    			},
    			{
    				name: "Nigeria",
    				imposed: "Y"
    			},
    			{
    				name: "Russia",
    				imposed: "Y"
    			},
    			{
    				name: "Sudan",
    				imposed: "Y"
    			},
    			{
    				name: "Thailand",
    				imposed: "N"
    			},
    			{
    				name: "UAE",
    				imposed: "Y"
    			}
    		]
    	},
    	{
    		Type: "Social media blocks",
    		Countries: [
    			{
    				name: "Azerbaijan",
    				imposed: "Y"
    			},
    			{
    				name: "Bangladesh",
    				imposed: "Y"
    			},
    			{
    				name: "Belarus",
    				imposed: "N"
    			},
    			{
    				name: "Cuba",
    				imposed: "Y"
    			},
    			{
    				name: "Egypt",
    				imposed: "Y"
    			},
    			{
    				name: "Ethiopia",
    				imposed: "Y"
    			},
    			{
    				name: "India",
    				imposed: "Y"
    			},
    			{
    				name: "Indonesia",
    				imposed: "Y"
    			},
    			{
    				name: "Iran",
    				imposed: "Y"
    			},
    			{
    				name: "Jordan",
    				imposed: "Y"
    			},
    			{
    				name: "Kazakhstan",
    				imposed: "Y"
    			},
    			{
    				name: "Malaysia",
    				imposed: "N"
    			},
    			{
    				name: "Myanmar",
    				imposed: "Y"
    			},
    			{
    				name: "Nigeria",
    				imposed: "N"
    			},
    			{
    				name: "Russia",
    				imposed: "Y"
    			},
    			{
    				name: "Sudan",
    				imposed: "N"
    			},
    			{
    				name: "Thailand",
    				imposed: "N"
    			},
    			{
    				name: "UAE",
    				imposed: "Y"
    			}
    		]
    	},
    	{
    		Type: "Blackouts",
    		Countries: [
    			{
    				name: "Azerbaijan",
    				imposed: "Y"
    			},
    			{
    				name: "Bangladesh",
    				imposed: "Y"
    			},
    			{
    				name: "Belarus",
    				imposed: "Y"
    			},
    			{
    				name: "Cuba",
    				imposed: "Y"
    			},
    			{
    				name: "Egypt",
    				imposed: "N"
    			},
    			{
    				name: "Ethiopia",
    				imposed: "Y"
    			},
    			{
    				name: "India",
    				imposed: "Y"
    			},
    			{
    				name: "Indonesia",
    				imposed: "Y"
    			},
    			{
    				name: "Iran",
    				imposed: "Y"
    			},
    			{
    				name: "Jordan",
    				imposed: "Y"
    			},
    			{
    				name: "Kazakhstan",
    				imposed: "Y"
    			},
    			{
    				name: "Malaysia",
    				imposed: "N"
    			},
    			{
    				name: "Myanmar",
    				imposed: "Y"
    			},
    			{
    				name: "Nigeria",
    				imposed: "N"
    			},
    			{
    				name: "Russia",
    				imposed: "N"
    			},
    			{
    				name: "Sudan",
    				imposed: "Y"
    			},
    			{
    				name: "Thailand",
    				imposed: "N"
    			},
    			{
    				name: "UAE",
    				imposed: "N"
    			}
    		]
    	}
    ];

    /* src/App.svelte generated by Svelte v3.38.2 */
    const file = "src/App.svelte";

    function get_each_context(ctx, list, i) {
    	const child_ctx = ctx.slice();
    	child_ctx[17] = list[i];
    	child_ctx[19] = i;
    	return child_ctx;
    }

    function get_each_context_1(ctx, list, i) {
    	const child_ctx = ctx.slice();
    	child_ctx[20] = list[i];
    	child_ctx[19] = i;
    	return child_ctx;
    }

    function get_each_context_2(ctx, list, i) {
    	const child_ctx = ctx.slice();
    	child_ctx[22] = list[i];
    	child_ctx[19] = i;
    	return child_ctx;
    }

    // (42:4) {#if width}
    function create_if_block_1(ctx) {
    	let tr;
    	let t0;
    	let t1;
    	let t2;
    	let each1_anchor;
    	let if_block0 = !/*$isMobile*/ ctx[3] && create_if_block_5(ctx);
    	let each_value_2 = data;
    	validate_each_argument(each_value_2);
    	let each_blocks_1 = [];

    	for (let i = 0; i < each_value_2.length; i += 1) {
    		each_blocks_1[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
    	}

    	let if_block1 = /*$isMobile*/ ctx[3] && create_if_block_4(ctx);
    	let each_value = data[0].Countries;
    	validate_each_argument(each_value);
    	let each_blocks = [];

    	for (let i = 0; i < each_value.length; i += 1) {
    		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
    	}

    	const block = {
    		c: function create() {
    			tr = element("tr");
    			if (if_block0) if_block0.c();
    			t0 = space();

    			for (let i = 0; i < each_blocks_1.length; i += 1) {
    				each_blocks_1[i].c();
    			}

    			t1 = space();
    			if (if_block1) if_block1.c();
    			t2 = space();

    			for (let i = 0; i < each_blocks.length; i += 1) {
    				each_blocks[i].c();
    			}

    			each1_anchor = empty$2();
    			attr_dev(tr, "class", "svelte-1gpwgjk");
    			add_location(tr, file, 42, 6, 1116);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, tr, anchor);
    			if (if_block0) if_block0.m(tr, null);
    			append_dev(tr, t0);

    			for (let i = 0; i < each_blocks_1.length; i += 1) {
    				each_blocks_1[i].m(tr, null);
    			}

    			append_dev(tr, t1);
    			if (if_block1) if_block1.m(tr, null);
    			insert_dev(target, t2, anchor);

    			for (let i = 0; i < each_blocks.length; i += 1) {
    				each_blocks[i].m(target, anchor);
    			}

    			insert_dev(target, each1_anchor, anchor);
    		},
    		p: function update(ctx, dirty) {
    			if (!/*$isMobile*/ ctx[3]) {
    				if (if_block0) ; else {
    					if_block0 = create_if_block_5(ctx);
    					if_block0.c();
    					if_block0.m(tr, t0);
    				}
    			} else if (if_block0) {
    				if_block0.d(1);
    				if_block0 = null;
    			}

    			if (dirty & /*data, hoveredType, hoveredCountry, hoveredIndex*/ 2) {
    				each_value_2 = data;
    				validate_each_argument(each_value_2);
    				let i;

    				for (i = 0; i < each_value_2.length; i += 1) {
    					const child_ctx = get_each_context_2(ctx, each_value_2, i);

    					if (each_blocks_1[i]) {
    						each_blocks_1[i].p(child_ctx, dirty);
    					} else {
    						each_blocks_1[i] = create_each_block_2(child_ctx);
    						each_blocks_1[i].c();
    						each_blocks_1[i].m(tr, t1);
    					}
    				}

    				for (; i < each_blocks_1.length; i += 1) {
    					each_blocks_1[i].d(1);
    				}

    				each_blocks_1.length = each_value_2.length;
    			}

    			if (/*$isMobile*/ ctx[3]) {
    				if (if_block1) ; else {
    					if_block1 = create_if_block_4(ctx);
    					if_block1.c();
    					if_block1.m(tr, null);
    				}
    			} else if (if_block1) {
    				if_block1.d(1);
    				if_block1 = null;
    			}

    			if (dirty & /*hovered, hoveredIndex, $hoveredCountry, data, hoveredCountry, hoveredType, $isMobile*/ 27) {
    				each_value = data[0].Countries;
    				validate_each_argument(each_value);
    				let i;

    				for (i = 0; i < each_value.length; i += 1) {
    					const child_ctx = get_each_context(ctx, each_value, i);

    					if (each_blocks[i]) {
    						each_blocks[i].p(child_ctx, dirty);
    					} else {
    						each_blocks[i] = create_each_block(child_ctx);
    						each_blocks[i].c();
    						each_blocks[i].m(each1_anchor.parentNode, each1_anchor);
    					}
    				}

    				for (; i < each_blocks.length; i += 1) {
    					each_blocks[i].d(1);
    				}

    				each_blocks.length = each_value.length;
    			}
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(tr);
    			if (if_block0) if_block0.d();
    			destroy_each(each_blocks_1, detaching);
    			if (if_block1) if_block1.d();
    			if (detaching) detach_dev(t2);
    			destroy_each(each_blocks, detaching);
    			if (detaching) detach_dev(each1_anchor);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block_1.name,
    		type: "if",
    		source: "(42:4) {#if width}",
    		ctx
    	});

    	return block;
    }

    // (44:8) {#if !$isMobile}
    function create_if_block_5(ctx) {
    	let th;

    	const block = {
    		c: function create() {
    			th = element("th");
    			attr_dev(th, "class", "country svelte-1gpwgjk");
    			add_location(th, file, 44, 10, 1156);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, th, anchor);
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(th);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block_5.name,
    		type: "if",
    		source: "(44:8) {#if !$isMobile}",
    		ctx
    	});

    	return block;
    }

    // (47:8) {#each data as column, index}
    function create_each_block_2(ctx) {
    	let th;
    	let span;
    	let t_value = /*column*/ ctx[22].Type + "";
    	let t;
    	let mounted;
    	let dispose;

    	function func(...args) {
    		return /*func*/ ctx[6](/*column*/ ctx[22], ...args);
    	}

    	function mouseover_handler() {
    		return /*mouseover_handler*/ ctx[7](/*column*/ ctx[22], /*index*/ ctx[19]);
    	}

    	const block = {
    		c: function create() {
    			th = element("th");
    			span = element("span");
    			t = text(t_value);
    			attr_dev(span, "class", "svelte-1gpwgjk");
    			add_location(span, file, 62, 13, 1767);
    			attr_dev(th, "class", "type svelte-1gpwgjk");
    			attr_dev(th, "aria-label", "" + (/*column*/ ctx[22].Type + ": " + data.find(func).Countries.filter(func_1).length + " / 18 countries"));
    			add_location(th, file, 47, 10, 1241);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, th, anchor);
    			append_dev(th, span);
    			append_dev(span, t);

    			if (!mounted) {
    				dispose = [
    					listen_dev(th, "mouseover", mouseover_handler, false, false, false),
    					listen_dev(th, "mouseleave", /*mouseleave_handler*/ ctx[8], false, false, false)
    				];

    				mounted = true;
    			}
    		},
    		p: function update(new_ctx, dirty) {
    			ctx = new_ctx;
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(th);
    			mounted = false;
    			run_all(dispose);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_each_block_2.name,
    		type: "each",
    		source: "(47:8) {#each data as column, index}",
    		ctx
    	});

    	return block;
    }

    // (66:8) {#if $isMobile}
    function create_if_block_4(ctx) {
    	let th;

    	const block = {
    		c: function create() {
    			th = element("th");
    			attr_dev(th, "class", "country svelte-1gpwgjk");
    			add_location(th, file, 66, 10, 1860);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, th, anchor);
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(th);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block_4.name,
    		type: "if",
    		source: "(66:8) {#if $isMobile}",
    		ctx
    	});

    	return block;
    }

    // (88:10) {#if !$isMobile}
    function create_if_block_3(ctx) {
    	let td;
    	let t_value = /*country*/ ctx[17].name + "";
    	let t;

    	const block = {
    		c: function create() {
    			td = element("td");
    			t = text(t_value);
    			attr_dev(td, "class", "country svelte-1gpwgjk");
    			add_location(td, file, 88, 12, 2544);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, td, anchor);
    			append_dev(td, t);
    		},
    		p: noop$2,
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(td);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block_3.name,
    		type: "if",
    		source: "(88:10) {#if !$isMobile}",
    		ctx
    	});

    	return block;
    }

    // (92:10) {#each data.map((d) => d.Type) as type, index}
    function create_each_block_1(ctx) {
    	let td;
    	let td_class_value;

    	function func_3(...args) {
    		return /*func_3*/ ctx[9](/*type*/ ctx[20], ...args);
    	}

    	function func_4(...args) {
    		return /*func_4*/ ctx[10](/*country*/ ctx[17], ...args);
    	}

    	function func_5(...args) {
    		return /*func_5*/ ctx[11](/*type*/ ctx[20], ...args);
    	}

    	function func_6(...args) {
    		return /*func_6*/ ctx[12](/*country*/ ctx[17], ...args);
    	}

    	const block = {
    		c: function create() {
    			td = element("td");

    			attr_dev(td, "class", td_class_value = "type " + data.find(func_3).Countries.find(func_4).imposed.toLowerCase() + " " + /*index*/ ctx[19] + " " + (typeof /*hoveredIndex*/ ctx[1] === "number"
    			? /*hoveredIndex*/ ctx[1] === /*index*/ ctx[19]
    				? "hovered"
    				: "unhovered"
    			: "") + " svelte-1gpwgjk");

    			attr_dev(td, "aria-label", data.find(func_5).Countries.find(func_6).imposed.toLowerCase() == "y"
    			? `${/*type*/ ctx[20]} in ${/*country*/ ctx[17].name}: Yes`
    			: `${/*type*/ ctx[20]} in ${/*country*/ ctx[17].name}: No`);

    			add_location(td, file, 92, 12, 2670);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, td, anchor);
    		},
    		p: function update(new_ctx, dirty) {
    			ctx = new_ctx;

    			if (dirty & /*hoveredIndex*/ 2 && td_class_value !== (td_class_value = "type " + data.find(func_3).Countries.find(func_4).imposed.toLowerCase() + " " + /*index*/ ctx[19] + " " + (typeof /*hoveredIndex*/ ctx[1] === "number"
    			? /*hoveredIndex*/ ctx[1] === /*index*/ ctx[19]
    				? "hovered"
    				: "unhovered"
    			: "") + " svelte-1gpwgjk")) {
    				attr_dev(td, "class", td_class_value);
    			}
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(td);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_each_block_1.name,
    		type: "each",
    		source: "(92:10) {#each data.map((d) => d.Type) as type, index}",
    		ctx
    	});

    	return block;
    }

    // (111:10) {#if $isMobile}
    function create_if_block_2(ctx) {
    	let td;
    	let t_value = /*country*/ ctx[17].name + "";
    	let t;

    	const block = {
    		c: function create() {
    			td = element("td");
    			t = text(t_value);
    			attr_dev(td, "class", "country svelte-1gpwgjk");
    			add_location(td, file, 111, 12, 3400);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, td, anchor);
    			append_dev(td, t);
    		},
    		p: noop$2,
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(td);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block_2.name,
    		type: "if",
    		source: "(111:10) {#if $isMobile}",
    		ctx
    	});

    	return block;
    }

    // (70:6) {#each data[0].Countries as country, index}
    function create_each_block(ctx) {
    	let tr;
    	let t0;
    	let t1;
    	let t2;
    	let tr_class_value;
    	let mounted;
    	let dispose;
    	let if_block0 = !/*$isMobile*/ ctx[3] && create_if_block_3(ctx);
    	let each_value_1 = data.map(func_2);
    	validate_each_argument(each_value_1);
    	let each_blocks = [];

    	for (let i = 0; i < each_value_1.length; i += 1) {
    		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
    	}

    	let if_block1 = /*$isMobile*/ ctx[3] && create_if_block_2(ctx);

    	function mouseover_handler_1() {
    		return /*mouseover_handler_1*/ ctx[13](/*country*/ ctx[17]);
    	}

    	function focus_handler() {
    		return /*focus_handler*/ ctx[14](/*country*/ ctx[17]);
    	}

    	const block = {
    		c: function create() {
    			tr = element("tr");
    			if (if_block0) if_block0.c();
    			t0 = space();

    			for (let i = 0; i < each_blocks.length; i += 1) {
    				each_blocks[i].c();
    			}

    			t1 = space();
    			if (if_block1) if_block1.c();
    			t2 = space();

    			attr_dev(tr, "class", tr_class_value = "" + (null_to_empty(/*hovered*/ ctx[0] && typeof /*hoveredIndex*/ ctx[1] !== "number" || /*$hoveredCountry*/ ctx[4]
    			? /*hovered*/ ctx[0] === /*country*/ ctx[17].name || /*$hoveredCountry*/ ctx[4] === /*country*/ ctx[17].name
    				? "hovered"
    				: "unhovered"
    			: "") + " svelte-1gpwgjk"));

    			add_location(tr, file, 70, 8, 1967);
    		},
    		m: function mount(target, anchor) {
    			insert_dev(target, tr, anchor);
    			if (if_block0) if_block0.m(tr, null);
    			append_dev(tr, t0);

    			for (let i = 0; i < each_blocks.length; i += 1) {
    				each_blocks[i].m(tr, null);
    			}

    			append_dev(tr, t1);
    			if (if_block1) if_block1.m(tr, null);
    			append_dev(tr, t2);

    			if (!mounted) {
    				dispose = [
    					listen_dev(tr, "mouseover", mouseover_handler_1, false, false, false),
    					listen_dev(tr, "focus", focus_handler, false, false, false)
    				];

    				mounted = true;
    			}
    		},
    		p: function update(new_ctx, dirty) {
    			ctx = new_ctx;

    			if (!/*$isMobile*/ ctx[3]) {
    				if (if_block0) {
    					if_block0.p(ctx, dirty);
    				} else {
    					if_block0 = create_if_block_3(ctx);
    					if_block0.c();
    					if_block0.m(tr, t0);
    				}
    			} else if (if_block0) {
    				if_block0.d(1);
    				if_block0 = null;
    			}

    			if (dirty & /*data, hoveredIndex*/ 2) {
    				each_value_1 = data.map(func_2);
    				validate_each_argument(each_value_1);
    				let i;

    				for (i = 0; i < each_value_1.length; i += 1) {
    					const child_ctx = get_each_context_1(ctx, each_value_1, i);

    					if (each_blocks[i]) {
    						each_blocks[i].p(child_ctx, dirty);
    					} else {
    						each_blocks[i] = create_each_block_1(child_ctx);
    						each_blocks[i].c();
    						each_blocks[i].m(tr, t1);
    					}
    				}

    				for (; i < each_blocks.length; i += 1) {
    					each_blocks[i].d(1);
    				}

    				each_blocks.length = each_value_1.length;
    			}

    			if (/*$isMobile*/ ctx[3]) {
    				if (if_block1) {
    					if_block1.p(ctx, dirty);
    				} else {
    					if_block1 = create_if_block_2(ctx);
    					if_block1.c();
    					if_block1.m(tr, t2);
    				}
    			} else if (if_block1) {
    				if_block1.d(1);
    				if_block1 = null;
    			}

    			if (dirty & /*hovered, hoveredIndex, $hoveredCountry*/ 19 && tr_class_value !== (tr_class_value = "" + (null_to_empty(/*hovered*/ ctx[0] && typeof /*hoveredIndex*/ ctx[1] !== "number" || /*$hoveredCountry*/ ctx[4]
    			? /*hovered*/ ctx[0] === /*country*/ ctx[17].name || /*$hoveredCountry*/ ctx[4] === /*country*/ ctx[17].name
    				? "hovered"
    				: "unhovered"
    			: "") + " svelte-1gpwgjk"))) {
    				attr_dev(tr, "class", tr_class_value);
    			}
    		},
    		d: function destroy(detaching) {
    			if (detaching) detach_dev(tr);
    			if (if_block0) if_block0.d();
    			destroy_each(each_blocks, detaching);
    			if (if_block1) if_block1.d();
    			mounted = false;
    			run_all(dispose);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_each_block.name,
    		type: "each",
    		source: "(70:6) {#each data[0].Countries as country, index}",
    		ctx
    	});

    	return block;
    }

    // (118:2) {#if !$isMobile}
    function create_if_block(ctx) {
    	let map;
    	let current;

    	map = new Map$1({
    			props: { data, width: /*width*/ ctx[2] / 4 },
    			$$inline: true
    		});

    	const block = {
    		c: function create() {
    			create_component(map.$$.fragment);
    		},
    		m: function mount(target, anchor) {
    			mount_component(map, target, anchor);
    			current = true;
    		},
    		p: function update(ctx, dirty) {
    			const map_changes = {};
    			if (dirty & /*width*/ 4) map_changes.width = /*width*/ ctx[2] / 4;
    			map.$set(map_changes);
    		},
    		i: function intro(local) {
    			if (current) return;
    			transition_in(map.$$.fragment, local);
    			current = true;
    		},
    		o: function outro(local) {
    			transition_out(map.$$.fragment, local);
    			current = false;
    		},
    		d: function destroy(detaching) {
    			destroy_component(map, detaching);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_if_block.name,
    		type: "if",
    		source: "(118:2) {#if !$isMobile}",
    		ctx
    	});

    	return block;
    }

    function create_fragment(ctx) {
    	let fallbackslistener;
    	let t0;
    	let window;
    	let t1;
    	let div2;
    	let div0;
    	let h1;
    	let t3;
    	let h2;
    	let t5;
    	let table;
    	let t6;
    	let t7;
    	let div1;
    	let span;
    	let t8;
    	let a;
    	let t10;
    	let div2_resize_listener;
    	let current;
    	let mounted;
    	let dispose;
    	fallbackslistener = new FallbacksListener({ $$inline: true });
    	window = new Window({ $$inline: true });
    	let if_block0 = /*width*/ ctx[2] && create_if_block_1(ctx);
    	let if_block1 = !/*$isMobile*/ ctx[3] && create_if_block(ctx);

    	const block = {
    		c: function create() {
    			create_component(fallbackslistener.$$.fragment);
    			t0 = space();
    			create_component(window.$$.fragment);
    			t1 = space();
    			div2 = element("div");
    			div0 = element("div");
    			h1 = element("h1");
    			h1.textContent = "Under control";
    			t3 = space();
    			h2 = element("h2");
    			h2.textContent = "Governments are increasingly using a range of censorship tactics to close\n      down and intimidate opposition.";
    			t5 = space();
    			table = element("table");
    			if (if_block0) if_block0.c();
    			t6 = space();
    			if (if_block1) if_block1.c();
    			t7 = space();
    			div1 = element("div");
    			span = element("span");
    			t8 = text("Source: ");
    			a = element("a");
    			a.textContent = "Freedom House";
    			t10 = text(" • Data: June 2020 - May 2021");
    			attr_dev(h1, "class", "chart-title");
    			add_location(h1, file, 27, 4, 751);
    			attr_dev(h2, "class", "chart-subtitle");
    			add_location(h2, file, 28, 4, 798);
    			attr_dev(div0, "class", "title-container svelte-1gpwgjk");
    			add_location(div0, file, 19, 2, 598);
    			attr_dev(table, "class", "svelte-1gpwgjk");
    			add_location(table, file, 34, 2, 966);
    			attr_dev(a, "href", "https://freedomhouse.org/");
    			attr_dev(a, "target", "_blank");
    			attr_dev(a, "rel", "noopener noreferrer");
    			add_location(a, file, 122, 15, 3617);
    			add_location(span, file, 121, 4, 3596);
    			attr_dev(div1, "class", "footer");
    			add_location(div1, file, 120, 2, 3571);
    			attr_dev(div2, "class", "chart-container svelte-1gpwgjk");
    			add_render_callback(() => /*div2_elementresize_handler*/ ctx[16].call(div2));
    			add_location(div2, file, 17, 0, 450);
    		},
    		l: function claim(nodes) {
    			throw new Error("options.hydrate only works if the component was compiled with the `hydratable: true` option");
    		},
    		m: function mount(target, anchor) {
    			mount_component(fallbackslistener, target, anchor);
    			insert_dev(target, t0, anchor);
    			mount_component(window, target, anchor);
    			insert_dev(target, t1, anchor);
    			insert_dev(target, div2, anchor);
    			append_dev(div2, div0);
    			append_dev(div0, h1);
    			append_dev(div0, t3);
    			append_dev(div0, h2);
    			append_dev(div2, t5);
    			append_dev(div2, table);
    			if (if_block0) if_block0.m(table, null);
    			append_dev(div2, t6);
    			if (if_block1) if_block1.m(div2, null);
    			append_dev(div2, t7);
    			append_dev(div2, div1);
    			append_dev(div1, span);
    			append_dev(span, t8);
    			append_dev(span, a);
    			append_dev(span, t10);
    			div2_resize_listener = add_resize_listener(div2, /*div2_elementresize_handler*/ ctx[16].bind(div2));
    			current = true;

    			if (!mounted) {
    				dispose = [
    					listen_dev(div0, "click", /*click_handler*/ ctx[5], false, false, false),
    					listen_dev(table, "mouseleave", /*mouseleave_handler_1*/ ctx[15], false, false, false)
    				];

    				mounted = true;
    			}
    		},
    		p: function update(ctx, [dirty]) {
    			if (/*width*/ ctx[2]) {
    				if (if_block0) {
    					if_block0.p(ctx, dirty);
    				} else {
    					if_block0 = create_if_block_1(ctx);
    					if_block0.c();
    					if_block0.m(table, null);
    				}
    			} else if (if_block0) {
    				if_block0.d(1);
    				if_block0 = null;
    			}

    			if (!/*$isMobile*/ ctx[3]) {
    				if (if_block1) {
    					if_block1.p(ctx, dirty);

    					if (dirty & /*$isMobile*/ 8) {
    						transition_in(if_block1, 1);
    					}
    				} else {
    					if_block1 = create_if_block(ctx);
    					if_block1.c();
    					transition_in(if_block1, 1);
    					if_block1.m(div2, t7);
    				}
    			} else if (if_block1) {
    				group_outros();

    				transition_out(if_block1, 1, 1, () => {
    					if_block1 = null;
    				});

    				check_outros();
    			}
    		},
    		i: function intro(local) {
    			if (current) return;
    			transition_in(fallbackslistener.$$.fragment, local);
    			transition_in(window.$$.fragment, local);
    			transition_in(if_block1);
    			current = true;
    		},
    		o: function outro(local) {
    			transition_out(fallbackslistener.$$.fragment, local);
    			transition_out(window.$$.fragment, local);
    			transition_out(if_block1);
    			current = false;
    		},
    		d: function destroy(detaching) {
    			destroy_component(fallbackslistener, detaching);
    			if (detaching) detach_dev(t0);
    			destroy_component(window, detaching);
    			if (detaching) detach_dev(t1);
    			if (detaching) detach_dev(div2);
    			if (if_block0) if_block0.d();
    			if (if_block1) if_block1.d();
    			div2_resize_listener();
    			mounted = false;
    			run_all(dispose);
    		}
    	};

    	dispatch_dev("SvelteRegisterBlock", {
    		block,
    		id: create_fragment.name,
    		type: "component",
    		source: "",
    		ctx
    	});

    	return block;
    }

    const func_1 = d => d.imposed === "Y";
    const func_2 = d => d.Type;

    function instance($$self, $$props, $$invalidate) {
    	let $isMobile;
    	let $hoveredCountry;
    	validate_store(isMobile, "isMobile");
    	component_subscribe($$self, isMobile, $$value => $$invalidate(3, $isMobile = $$value));
    	validate_store(hoveredCountry, "hoveredCountry");
    	component_subscribe($$self, hoveredCountry, $$value => $$invalidate(4, $hoveredCountry = $$value));
    	let { $$slots: slots = {}, $$scope } = $$props;
    	validate_slots("App", slots, []);
    	let hovered;
    	let hoveredIndex;
    	let width;
    	const writable_props = [];

    	Object.keys($$props).forEach(key => {
    		if (!~writable_props.indexOf(key) && key.slice(0, 2) !== "$$") console.warn(`<App> was created with unknown prop '${key}'`);
    	});

    	const click_handler = () => {
    		$$invalidate(0, hovered = null);
    		hoveredCountry.set(null);
    		hoveredType.set(null);
    	};

    	const func = (column, d) => d.Type === column.Type;

    	const mouseover_handler = (column, index) => {
    		hoveredType.set(column.Type);
    		hoveredCountry.set(null);
    		$$invalidate(1, hoveredIndex = index);
    	};

    	const mouseleave_handler = () => {
    		hoveredType.set(null);
    		$$invalidate(1, hoveredIndex = null);
    	};

    	const func_3 = (type, d) => d.Type === type;
    	const func_4 = (country, d) => d.name === country.name;
    	const func_5 = (type, d) => d.Type === type;
    	const func_6 = (country, d) => d.name === country.name;

    	const mouseover_handler_1 = country => {
    		$$invalidate(0, hovered = country.name);
    		hoveredCountry.set(country.name);
    		hoveredType.set(null);
    	};

    	const focus_handler = country => {
    		$$invalidate(0, hovered = country.name);
    		hoveredCountry.set(country.name);
    	};

    	const mouseleave_handler_1 = () => {
    		$$invalidate(0, hovered = null);
    		hoveredCountry.set(null);
    		hoveredType.set(null);
    	};

    	function div2_elementresize_handler() {
    		width = this.clientWidth;
    		$$invalidate(2, width);
    	}

    	$$self.$capture_state = () => ({
    		Window,
    		FallbacksListener,
    		Map: Map$1,
    		data,
    		hoveredCountry,
    		hoveredType,
    		isMobile,
    		hovered,
    		hoveredIndex,
    		width,
    		$isMobile,
    		$hoveredCountry
    	});

    	$$self.$inject_state = $$props => {
    		if ("hovered" in $$props) $$invalidate(0, hovered = $$props.hovered);
    		if ("hoveredIndex" in $$props) $$invalidate(1, hoveredIndex = $$props.hoveredIndex);
    		if ("width" in $$props) $$invalidate(2, width = $$props.width);
    	};

    	if ($$props && "$$inject" in $$props) {
    		$$self.$inject_state($$props.$$inject);
    	}

    	return [
    		hovered,
    		hoveredIndex,
    		width,
    		$isMobile,
    		$hoveredCountry,
    		click_handler,
    		func,
    		mouseover_handler,
    		mouseleave_handler,
    		func_3,
    		func_4,
    		func_5,
    		func_6,
    		mouseover_handler_1,
    		focus_handler,
    		mouseleave_handler_1,
    		div2_elementresize_handler
    	];
    }

    class App extends SvelteComponentDev {
    	constructor(options) {
    		super(options);
    		init(this, options, instance, create_fragment, safe_not_equal, {});

    		dispatch_dev("SvelteRegisterComponent", {
    			component: this,
    			tagName: "App",
    			options,
    			id: create_fragment.name
    		});
    	}
    }

    let target = document.querySelector("body");

    // *** Use with Webflow ***
    // let target;
    // if ({"env":{"isProd":false}}.env.isProd) {
    //   target = document.querySelector("main");
    // } else {
    //   target = document.querySelector("body");
    // }
    const app = new App({
      target,
    });

    return app;

}());
//# sourceMappingURL=bundle.js.map
