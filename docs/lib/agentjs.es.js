// @prayas_abhinav/agentjs-core 1.2.0: a copy of dist/index.es.js, built from github.com/prayasabhinav/AgentJS at the 1.2.0 commit.
// Rebuild and copy it as docs/lib/README.md says.
// The site loads this copy, not a CDN, because npm has only 1.0.1.
var xr = Object.defineProperty;
var wr = (s, t, e) => t in s ? xr(s, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : s[t] = e;
var S = (s, t, e) => (wr(s, typeof t != "symbol" ? t + "" : t, e), e);
import * as L from "@tensorflow/tfjs";
function vr(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var po = { exports: {} };
(function(s) {
  var t = Object.prototype.hasOwnProperty, e = "~";
  function i() {
  }
  Object.create && (i.prototype = /* @__PURE__ */ Object.create(null), new i().__proto__ || (e = !1));
  function n(c, l, h) {
    this.fn = c, this.context = l, this.once = h || !1;
  }
  function o(c, l, h, d, u) {
    if (typeof h != "function")
      throw new TypeError("The listener must be a function");
    var f = new n(h, d || c, u), g = e ? e + l : l;
    return c._events[g] ? c._events[g].fn ? c._events[g] = [c._events[g], f] : c._events[g].push(f) : (c._events[g] = f, c._eventsCount++), c;
  }
  function r(c, l) {
    --c._eventsCount === 0 ? c._events = new i() : delete c._events[l];
  }
  function a() {
    this._events = new i(), this._eventsCount = 0;
  }
  a.prototype.eventNames = function() {
    var l = [], h, d;
    if (this._eventsCount === 0)
      return l;
    for (d in h = this._events)
      t.call(h, d) && l.push(e ? d.slice(1) : d);
    return Object.getOwnPropertySymbols ? l.concat(Object.getOwnPropertySymbols(h)) : l;
  }, a.prototype.listeners = function(l) {
    var h = e ? e + l : l, d = this._events[h];
    if (!d)
      return [];
    if (d.fn)
      return [d.fn];
    for (var u = 0, f = d.length, g = new Array(f); u < f; u++)
      g[u] = d[u].fn;
    return g;
  }, a.prototype.listenerCount = function(l) {
    var h = e ? e + l : l, d = this._events[h];
    return d ? d.fn ? 1 : d.length : 0;
  }, a.prototype.emit = function(l, h, d, u, f, g) {
    var p = e ? e + l : l;
    if (!this._events[p])
      return !1;
    var m = this._events[p], y = arguments.length, b, x;
    if (m.fn) {
      switch (m.once && this.removeListener(l, m.fn, void 0, !0), y) {
        case 1:
          return m.fn.call(m.context), !0;
        case 2:
          return m.fn.call(m.context, h), !0;
        case 3:
          return m.fn.call(m.context, h, d), !0;
        case 4:
          return m.fn.call(m.context, h, d, u), !0;
        case 5:
          return m.fn.call(m.context, h, d, u, f), !0;
        case 6:
          return m.fn.call(m.context, h, d, u, f, g), !0;
      }
      for (x = 1, b = new Array(y - 1); x < y; x++)
        b[x - 1] = arguments[x];
      m.fn.apply(m.context, b);
    } else {
      var w = m.length, v;
      for (x = 0; x < w; x++)
        switch (m[x].once && this.removeListener(l, m[x].fn, void 0, !0), y) {
          case 1:
            m[x].fn.call(m[x].context);
            break;
          case 2:
            m[x].fn.call(m[x].context, h);
            break;
          case 3:
            m[x].fn.call(m[x].context, h, d);
            break;
          case 4:
            m[x].fn.call(m[x].context, h, d, u);
            break;
          default:
            if (!b)
              for (v = 1, b = new Array(y - 1); v < y; v++)
                b[v - 1] = arguments[v];
            m[x].fn.apply(m[x].context, b);
        }
    }
    return !0;
  }, a.prototype.on = function(l, h, d) {
    return o(this, l, h, d, !1);
  }, a.prototype.once = function(l, h, d) {
    return o(this, l, h, d, !0);
  }, a.prototype.removeListener = function(l, h, d, u) {
    var f = e ? e + l : l;
    if (!this._events[f])
      return this;
    if (!h)
      return r(this, f), this;
    var g = this._events[f];
    if (g.fn)
      g.fn === h && (!u || g.once) && (!d || g.context === d) && r(this, f);
    else {
      for (var p = 0, m = [], y = g.length; p < y; p++)
        (g[p].fn !== h || u && !g[p].once || d && g[p].context !== d) && m.push(g[p]);
      m.length ? this._events[f] = m.length === 1 ? m[0] : m : r(this, f);
    }
    return this;
  }, a.prototype.removeAllListeners = function(l) {
    var h;
    return l ? (h = e ? e + l : l, this._events[h] && r(this, h)) : (this._events = new i(), this._eventsCount = 0), this;
  }, a.prototype.off = a.prototype.removeListener, a.prototype.addListener = a.prototype.on, a.prefixed = e, a.EventEmitter = a, s.exports = a;
})(po);
var Mr = po.exports;
const st = /* @__PURE__ */ vr(Mr);
let Ye;
const Sr = new Uint8Array(16);
function _r() {
  if (!Ye && (Ye = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !Ye))
    throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
  return Ye(Sr);
}
const J = [];
for (let s = 0; s < 256; ++s)
  J.push((s + 256).toString(16).slice(1));
function Cr(s, t = 0) {
  return J[s[t + 0]] + J[s[t + 1]] + J[s[t + 2]] + J[s[t + 3]] + "-" + J[s[t + 4]] + J[s[t + 5]] + "-" + J[s[t + 6]] + J[s[t + 7]] + "-" + J[s[t + 8]] + J[s[t + 9]] + "-" + J[s[t + 10]] + J[s[t + 11]] + J[s[t + 12]] + J[s[t + 13]] + J[s[t + 14]] + J[s[t + 15]];
}
const Ar = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto), Nn = {
  randomUUID: Ar
};
function Pr(s, t, e) {
  if (Nn.randomUUID && !t && !s)
    return Nn.randomUUID();
  s = s || {};
  const i = s.random || (s.rng || _r)();
  if (i[6] = i[6] & 15 | 64, i[8] = i[8] & 63 | 128, t) {
    e = e || 0;
    for (let n = 0; n < 16; ++n)
      t[e + n] = i[n];
    return t;
  }
  return Cr(i);
}
class mo extends st {
  constructor(t = Pr(), e = {}, i = { x: 0, y: 0 }) {
    super(), this.state = "active", this.id = t, this.properties = new Map(Object.entries(e)), this._position = i, this.createdAt = Date.now(), this.lastUpdated = this.createdAt, this.validateInitialState(), this.emitLifecycleEvent("agentCreated");
  }
  /**
   * Get agent property with type safety
   */
  getProperty(t) {
    return this.properties.get(t);
  }
  /**
   * Set agent property with validation and event emission
   */
  setProperty(t, e) {
    this.validateProperty(t, e);
    const i = this.properties.get(t);
    this.properties.set(t, e), this.lastUpdated = Date.now(), this.emitPropertyChanged(t, i ?? null, e);
  }
  /**
   * Get all agent properties as an object
   */
  getProperties() {
    return Object.fromEntries(this.properties.entries());
  }
  /**
   * Get all properties as readonly record
   */
  getAllProperties() {
    return Object.fromEntries(this.properties.entries());
  }
  /**
   * Check if agent has a specific property
   */
  hasProperty(t) {
    return this.properties.has(t);
  }
  /**
   * Remove a property from the agent
   */
  removeProperty(t) {
    const e = this.properties.has(t);
    if (e) {
      const i = this.properties.get(t);
      this.properties.delete(t), this.lastUpdated = Date.now(), this.emitPropertyChanged(t, i ?? null, null);
    }
    return e;
  }
  /**
   * Get current position
   */
  get position() {
    return this._position;
  }
  /**
   * Get current position (method form for compatibility)
   */
  getPosition() {
    return this._position;
  }
  /**
   * Set position with validation and event emission
   */
  setPosition(t) {
    this.validatePosition(t);
    const e = this._position;
    this._position = t, this.lastUpdated = Date.now(), this.emitPositionChanged(e, t);
  }
  /**
   * Translate position by offset
   */
  translate(t, e) {
    const i = {
      x: this._position.x + t,
      y: this._position.y + e
    };
    this.setPosition(i);
  }
  /**
   * Get current agent state
   */
  get currentState() {
    return this.state;
  }
  /**
   * Activate agent (make it active in simulation)
   */
  activate() {
    this.state !== "active" && (this.state = "active", this.emitLifecycleEvent("agentActivated"));
  }
  /**
   * Deactivate agent (remove from simulation but keep in memory)
   */
  deactivate() {
    this.state === "active" && (this.state = "dormant", this.emitLifecycleEvent("agentDeactivated"));
  }
  /**
   * Destroy agent (mark for removal from simulation)
   */
  destroy() {
    this.state !== "destroyed" && (this.state = "destroyed", this.emitLifecycleEvent("agentDestroyed"), this.removeAllListeners());
  }
  /**
   * Check if agent is active
   */
  isActive() {
    return this.state === "active";
  }
  /**
   * Check if agent is destroyed
   */
  isDestroyed() {
    return this.state === "destroyed";
  }
  /**
   * Serialize agent to JSON for persistence
   */
  toJSON() {
    return {
      id: this.id,
      state: this.state,
      position: this._position,
      properties: Object.fromEntries(this.properties.entries()),
      createdAt: this.createdAt,
      lastUpdated: this.lastUpdated
    };
  }
  /**
   * Get string representation of agent
   */
  toString() {
    return `Agent(${this.id}, ${this.state}, ${this._position.x}, ${this._position.y})`;
  }
  /**
   * Validate property value before setting
   * Override in subclasses for custom validation
   */
  validateProperty(t, e) {
    if (t === "" || t === null)
      throw new Error("Property key cannot be empty or null");
    if (e !== null && typeof e == "object" && !Array.isArray(e))
      try {
        JSON.stringify(e);
      } catch {
        throw new Error("Property value must be JSON serializable");
      }
  }
  /**
   * Validate position before setting
   * Override in subclasses for custom validation
   */
  validatePosition(t) {
    if (!isFinite(t.x) || !isFinite(t.y))
      throw new Error("Position coordinates must be finite numbers");
  }
  /**
   * Validate initial agent state
   */
  validateInitialState() {
    if (!this.id || this.id.length === 0)
      throw new Error("Agent ID cannot be empty");
  }
  /**
   * Emit property changed event
   */
  emitPropertyChanged(t, e, i) {
    const n = {
      type: "propertyChanged",
      timestamp: Date.now(),
      agent: this,
      property: t,
      oldValue: e,
      newValue: i
    };
    this.emit("propertyChanged", n);
  }
  /**
   * Emit position changed event
   */
  emitPositionChanged(t, e) {
    const i = {
      type: "positionChanged",
      timestamp: Date.now(),
      agent: this,
      oldPosition: t,
      newPosition: e
    };
    this.emit("positionChanged", i);
  }
  /**
   * Emit lifecycle event
   */
  emitLifecycleEvent(t) {
    const e = {
      type: t,
      timestamp: Date.now(),
      agent: this
    };
    this.emit(t, e);
  }
}
class yi extends mo {
  constructor(t, e = {}, i = { x: 0, y: 0 }) {
    super(t, e, i);
  }
  /**
   * Basic step implementation - override for custom behavior
   * By default, does nothing (static agent)
   */
  step() {
  }
  /**
   * Simple position update with validation
   */
  moveTo(t) {
    this.setPosition(t);
  }
  /**
   * Move relative to current position
   */
  moveBy(t, e) {
    this.translate(t, e);
  }
  /**
   * Set agent energy level (common property)
   */
  setEnergy(t) {
    if (t < 0)
      throw new Error("Energy cannot be negative");
    this.setProperty("energy", t);
  }
  /**
   * Get agent energy level
   */
  getEnergy() {
    return this.getProperty("energy") ?? 100;
  }
  /**
   * Set agent activity level (0-1)
   */
  setActivity(t) {
    if (t < 0 || t > 1)
      throw new Error("Activity must be between 0 and 1");
    this.setProperty("activity", t);
  }
  /**
   * Get agent activity level
   */
  getActivity() {
    return this.getProperty("activity") ?? 0.5;
  }
  /**
   * Check if agent is at a specific position
   */
  isAt(t) {
    return this.position.x === t.x && this.position.y === t.y;
  }
  /**
   * Calculate distance to another position
   */
  distanceTo(t) {
    const e = this.position.x - t.x, i = this.position.y - t.y;
    return Math.sqrt(e * e + i * i);
  }
  /**
   * Calculate distance to another agent
   */
  distanceToAgent(t) {
    return this.distanceTo(t.position);
  }
  /**
   * Check if agent is within a certain distance of a position
   */
  isNear(t, e) {
    return this.distanceTo(t) <= e;
  }
  /**
   * Check if agent is within a certain distance of another agent
   */
  isNearAgent(t, e) {
    return this.distanceToAgent(t) <= e;
  }
}
let Qi = null;
function Tr(s) {
  let t = s >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}
function Bn(s) {
  Qi = s === null ? null : Tr(s);
}
function R() {
  return Qi ? Qi() : Math.random();
}
class yo extends yi {
  constructor(t, e = {}, i = { x: 0, y: 0 }, n = {}) {
    super(t, e, i), this.velocity = { vx: 0, vy: 0 }, this.previousPosition = i, e.x !== void 0 && (i = { ...i, x: e.x }), e.y !== void 0 && (i = { ...i, y: e.y }), this.setProperty("x", i.x), this.setProperty("y", i.y), this.movementConfig = {
      maxSpeed: 5,
      acceleration: 1,
      friction: 0.95,
      bounceOnBoundary: !0,
      ...n
    };
  }
  /**
   * Update agent position based on velocity
   */
  step() {
    this.previousPosition = this.position;
    const t = this.getProperty("velocityX"), e = this.getProperty("velocityY");
    t !== void 0 && e !== void 0 && (this.velocity = { vx: t, vy: e }), this.velocity = this.applyFriction(this.velocity), this.velocity = this.limitSpeed(this.velocity);
    const i = {
      x: this.position.x + this.velocity.vx,
      y: this.position.y + this.velocity.vy
    };
    this.setPosition(i), this.setProperty("x", i.x), this.setProperty("y", i.y);
  }
  /**
   * Set velocity directly
   */
  setVelocity(t, e) {
    this.velocity = { vx: t, vy: e };
  }
  /**
   * Get current velocity
   */
  getVelocity() {
    return { ...this.velocity };
  }
  /**
   * Add force to velocity (acceleration)
   */
  addForce(t, e) {
    const i = this.movementConfig.acceleration;
    this.velocity = {
      vx: this.velocity.vx + t * i,
      vy: this.velocity.vy + e * i
    };
  }
  /**
   * Apply impulse (instant velocity change)
   */
  applyImpulse(t, e) {
    this.velocity = {
      vx: this.velocity.vx + t,
      vy: this.velocity.vy + e
    };
  }
  /**
   * Stop agent movement
   */
  stop() {
    this.velocity = { vx: 0, vy: 0 };
  }
  /**
   * Set target speed in current direction
   */
  setSpeed(t) {
    const e = this.getSpeed();
    if (e > 0) {
      const i = t / e;
      this.velocity = {
        vx: this.velocity.vx * i,
        vy: this.velocity.vy * i
      };
    }
  }
  /**
   * Get current speed (magnitude of velocity)
   */
  getSpeed() {
    return Math.sqrt(
      this.velocity.vx * this.velocity.vx + this.velocity.vy * this.velocity.vy
    );
  }
  /**
   * Get movement direction in radians
   */
  getDirection() {
    return Math.atan2(this.velocity.vy, this.velocity.vx);
  }
  /**
   * Move towards a target position
   */
  moveToward(t, e = 1) {
    const i = t.x - this.position.x, n = t.y - this.position.y, o = Math.sqrt(i * i + n * n);
    if (o > 0) {
      const r = i / o * e, a = n / o * e;
      this.addForce(r, a);
    }
  }
  /**
   * Move away from a position
   */
  moveAway(t, e = 1) {
    const i = this.position.x - t.x, n = this.position.y - t.y, o = Math.sqrt(i * i + n * n);
    if (o > 0) {
      const r = i / o * e, a = n / o * e;
      this.addForce(r, a);
    }
  }
  /**
   * Apply random movement (wandering behavior)
   */
  wander(t = 0.5) {
    const e = R() * 2 * Math.PI, i = Math.cos(e) * t, n = Math.sin(e) * t;
    this.addForce(i, n);
  }
  /**
   * Get movement configuration
   */
  getMovementConfig() {
    return { ...this.movementConfig };
  }
  /**
   * Update movement configuration
   */
  updateMovementConfig(t) {
    this.movementConfig = { ...this.movementConfig, ...t };
  }
  /**
   * Check if agent is moving
   */
  isMoving() {
    return this.getSpeed() > 1e-3;
  }
  /**
   * Handle boundary collision with environment
   */
  handleBoundaryCollision(t) {
    let { vx: e, vy: i } = this.velocity;
    (this.position.x <= 0 || this.position.x >= t.width) && (this.movementConfig.bounceOnBoundary ? e = -e * 0.8 : e = 0), (this.position.y <= 0 || this.position.y >= t.height) && (this.movementConfig.bounceOnBoundary ? i = -i * 0.8 : i = 0), this.velocity = { vx: e, vy: i };
  }
  /**
   * Apply friction to velocity
   */
  applyFriction(t) {
    const e = this.movementConfig.friction;
    return {
      vx: t.vx * e,
      vy: t.vy * e
    };
  }
  /**
   * Limit velocity to maximum speed
   */
  limitSpeed(t) {
    const e = Math.sqrt(
      t.vx * t.vx + t.vy * t.vy
    ), i = this.movementConfig.maxSpeed;
    if (e > i) {
      const n = i / e;
      return {
        vx: t.vx * n,
        vy: t.vy * n
      };
    }
    return t;
  }
}
class oe extends yi {
  constructor(t, e = {}, i = { x: 0, y: 0 }) {
    super(t, e, i), this.connections = /* @__PURE__ */ new Map(), this.incomingConnections = /* @__PURE__ */ new Set(), this.influence = 1, this.trustLevels = /* @__PURE__ */ new Map();
  }
  /**
   * Basic step - can be overridden for network-specific behaviors
   */
  step() {
    this.decayConnections(), this.updateInfluence();
  }
  /**
   * Create connection to another agent
   */
  connect(t, e = "default", i = 1, n = {}) {
    if (t.id === this.id)
      throw new Error("Agent cannot connect to itself");
    if (i < 0 || i > 1)
      throw new Error("Connection strength must be between 0 and 1");
    const o = {
      target: t,
      type: e,
      strength: i,
      createdAt: Date.now(),
      lastInteraction: Date.now(),
      metadata: { ...n }
    };
    this.connections.set(t.id, o), t instanceof oe && t.addIncomingConnection(this.id), this.emitConnectionEvent("connectionFormed", t, e, i);
  }
  /**
   * Remove connection to another agent
   */
  disconnect(t) {
    const e = this.connections.has(t.id);
    if (e) {
      const i = this.connections.get(t.id);
      this.connections.delete(t.id), t instanceof oe && t.removeIncomingConnection(this.id), this.emitConnectionEvent(
        "connectionBroken",
        t,
        i.type,
        i.strength
      );
    }
    return e;
  }
  /**
   * Check if connected to another agent
   */
  isConnectedTo(t) {
    return this.connections.has(t.id);
  }
  /**
   * Get connection to specific agent
   */
  getConnection(t) {
    return this.connections.get(t.id);
  }
  /**
   * Get all connections
   */
  getAllConnections() {
    return Array.from(this.connections.values());
  }
  /**
   * Get connections of specific type
   */
  getConnectionsByType(t) {
    return Array.from(this.connections.values()).filter(
      (e) => e.type === t
    );
  }
  /**
   * Get connection count
   */
  getConnectionCount() {
    return this.connections.size;
  }
  /**
   * Get strong connections (strength > 0.7)
   */
  getStrongConnections() {
    return Array.from(this.connections.values()).filter(
      (t) => t.strength > 0.7
    );
  }
  /**
   * Get weak connections (strength <= 0.3)
   */
  getWeakConnections() {
    return Array.from(this.connections.values()).filter(
      (t) => t.strength <= 0.3
    );
  }
  /**
   * Update connection strength
   */
  updateConnectionStrength(t, e) {
    if (e < 0 || e > 1)
      throw new Error("Connection strength must be between 0 and 1");
    const i = this.connections.get(t.id);
    if (!i)
      throw new Error(`No connection to agent ${t.id}`);
    const n = {
      ...i,
      strength: e,
      lastInteraction: Date.now()
    };
    this.connections.set(t.id, n), this.emitConnectionEvent(
      "connectionModified",
      t,
      i.type,
      e
    );
  }
  /**
   * Strengthen connection through interaction
   */
  strengthenConnection(t, e = 0.1) {
    const i = this.connections.get(t.id);
    if (i) {
      const n = Math.min(1, i.strength + e);
      this.updateConnectionStrength(t, n);
    }
  }
  /**
   * Weaken connection
   */
  weakenConnection(t, e = 0.1) {
    const i = this.connections.get(t.id);
    if (i) {
      const n = Math.max(0, i.strength - e);
      n === 0 ? this.disconnect(t) : this.updateConnectionStrength(t, n);
    }
  }
  /**
   * Set trust level for another agent
   */
  setTrust(t, e) {
    if (e < 0 || e > 1)
      throw new Error("Trust level must be between 0 and 1");
    this.trustLevels.set(t.id, e);
  }
  /**
   * Get trust level for another agent
   */
  getTrust(t) {
    return this.trustLevels.get(t.id) ?? 0.5;
  }
  /**
   * Get network influence
   */
  getInfluence() {
    return this.influence;
  }
  /**
   * Set network influence
   */
  setInfluence(t) {
    if (t < 0)
      throw new Error("Influence cannot be negative");
    this.influence = t;
  }
  /**
   * Get network neighbors (connected agents)
   */
  getNeighbors() {
    return Array.from(this.connections.values()).map((t) => t.target);
  }
  /**
   * Get neighbors within a certain trust threshold
   */
  getTrustedNeighbors(t = 0.7) {
    return this.getNeighbors().filter(
      (e) => this.getTrust(e) >= t
    );
  }
  /**
   * Calculate network statistics
   */
  getNetworkStats() {
    const t = Array.from(this.connections.values()), e = t.filter((r) => r.strength > 0.7), i = t.filter((r) => r.strength <= 0.3), n = t.length > 0 ? t.reduce((r, a) => r + a.strength, 0) / t.length : 0, o = this.calculateClusteringCoefficient();
    return {
      connectionCount: t.length,
      strongConnections: e.length,
      weakConnections: i.length,
      averageStrength: n,
      mostConnectedAgent: this.findMostConnectedNeighbor(),
      clusteringCoefficient: o
    };
  }
  /**
   * Add incoming connection reference
   */
  addIncomingConnection(t) {
    this.incomingConnections.add(t);
  }
  /**
   * Remove incoming connection reference
   */
  removeIncomingConnection(t) {
    this.incomingConnections.delete(t);
  }
  /**
   * Get incoming connection count
   */
  getIncomingConnectionCount() {
    return this.incomingConnections.size;
  }
  /**
   * Calculate degree centrality (total connections)
   */
  getDegreeCentrality() {
    return this.connections.size + this.incomingConnections.size;
  }
  /**
   * Decay connection strengths over time
   */
  decayConnections() {
    const e = Date.now(), i = 24 * 60 * 60 * 1e3;
    for (const [n, o] of this.connections.entries()) {
      const r = e - o.lastInteraction;
      if (r > i) {
        const a = Math.min(1e-3 * r / i, 0.1), c = Math.max(0, o.strength - a);
        if (c === 0)
          this.connections.delete(n), this.emitConnectionEvent(
            "connectionBroken",
            o.target,
            o.type,
            0
          );
        else {
          const l = {
            ...o,
            strength: c
          };
          this.connections.set(n, l);
        }
      }
    }
  }
  /**
   * Update influence based on network position
   */
  updateInfluence() {
    const t = Array.from(this.connections.values()).reduce(
      (i, n) => i + n.strength,
      0
    ), e = this.incomingConnections.size * 0.5;
    this.influence = Math.max(
      0.1,
      1 + t * 0.1 + e * 0.1
    );
  }
  /**
   * Calculate clustering coefficient
   */
  calculateClusteringCoefficient() {
    const t = this.getNeighbors();
    if (t.length < 2)
      return 0;
    let e = 0, i = 0;
    for (let n = 0; n < t.length; n++)
      for (let o = n + 1; o < t.length; o++) {
        i++;
        const r = t[n], a = t[o];
        r instanceof oe && a && r.isConnectedTo(a) && e++;
      }
    return i > 0 ? e / i : 0;
  }
  /**
   * Find the most connected neighbor
   */
  findMostConnectedNeighbor() {
    let t = -1, e = null;
    for (const i of this.getNeighbors())
      if (i instanceof oe) {
        const n = i.getConnectionCount();
        n > t && (t = n, e = i.id);
      }
    return e;
  }
  /**
   * Emit connection event
   */
  emitConnectionEvent(t, e, i, n) {
    const o = {
      type: t,
      timestamp: Date.now(),
      source: this,
      target: e,
      connectionType: i,
      strength: n
    };
    this.emit(t, o);
  }
}
class bo extends st {
  constructor(t) {
    super(), this.validateDimensions(t), this.dimensions = { ...t }, this.agents = /* @__PURE__ */ new Set(), this.agentPositions = /* @__PURE__ */ new Map();
  }
  /**
   * Add agent to environment at specified position
   */
  addAgent(t, e) {
    if (this.agents.has(t))
      throw new Error(`Agent ${t.id} is already in this environment`);
    const i = e ?? t.position;
    this.validatePosition(i), this.agents.add(t), this.agentPositions.set(t, i), e && t.setPosition(i), this.onAgentAdded(t, i), this.emit("agentAdded", { agent: t, position: i });
  }
  /**
   * Remove agent from environment
   */
  removeAgent(t) {
    return this.agents.has(t) ? (this.agents.delete(t), this.agentPositions.delete(t), this.onAgentRemoved(t), this.emit("agentRemoved", { agent: t }), !0) : !1;
  }
  /**
   * Move agent to new position within environment
   */
  moveAgent(t, e) {
    if (!this.agents.has(t))
      throw new Error(`Agent ${t.id} is not in this environment`);
    const i = this.applyBoundaryConditions(e), n = this.agentPositions.get(t);
    this.agentPositions.set(t, i), t.setPosition(i), this.onAgentMoved(t, n, i), this.emit("agentMoved", {
      agent: t,
      oldPosition: n,
      newPosition: i
    });
  }
  /**
   * Get agent's current position in environment
   */
  getAgentPosition(t) {
    return this.agentPositions.get(t);
  }
  /**
   * Get all agents in environment
   */
  getAllAgents() {
    return Array.from(this.agents);
  }
  /**
   * Get number of agents in environment
   */
  getAgentCount() {
    return this.agents.size;
  }
  /**
   * Check if position is within environment bounds
   */
  isValidPosition(t) {
    return t.x >= 0 && t.x <= this.dimensions.width && t.y >= 0 && t.y <= this.dimensions.height;
  }
  /**
   * Apply boundary conditions to position
   */
  applyBoundaryConditions(t) {
    switch (this.dimensions.boundaryType) {
      case "periodic":
        return this.applyPeriodicBoundary(t);
      case "reflective":
        return this.applyReflectiveBoundary(t);
      case "absorbing":
        return this.applyAbsorbingBoundary(t);
      default:
        throw new Error(
          `Unknown boundary type: ${this.dimensions.boundaryType}`
        );
    }
  }
  /**
   * Calculate distance between two positions
   */
  distance(t, e) {
    const i = t.x - e.x, n = t.y - e.y;
    return Math.sqrt(i * i + n * n);
  }
  /**
   * Get environment dimensions
   */
  getDimensions() {
    return { ...this.dimensions };
  }
  /**
   * Hook for subclasses when agent is added
   */
  onAgentAdded(t, e) {
  }
  /**
   * Hook for subclasses when agent is removed
   */
  onAgentRemoved(t) {
  }
  /**
   * Hook for subclasses when agent is moved
   */
  onAgentMoved(t, e, i) {
  }
  /**
   * Validate environment dimensions
   */
  validateDimensions(t) {
    if (t.width <= 0 || t.height <= 0)
      throw new Error("Environment dimensions must be positive");
    if (!isFinite(t.width) || !isFinite(t.height))
      throw new Error("Environment dimensions must be finite");
  }
  /**
   * Validate position coordinates
   */
  validatePosition(t) {
    if (!isFinite(t.x) || !isFinite(t.y))
      throw new Error("Position coordinates must be finite numbers");
  }
  /**
   * Apply periodic boundary conditions (wrap around)
   */
  applyPeriodicBoundary(t) {
    const e = (t.x % this.dimensions.width + this.dimensions.width) % this.dimensions.width, i = (t.y % this.dimensions.height + this.dimensions.height) % this.dimensions.height;
    return { x: e, y: i };
  }
  /**
   * Apply reflective boundary conditions (bounce back)
   */
  applyReflectiveBoundary(t) {
    let e = t.x, i = t.y;
    return e < 0 && (e = -e), e > this.dimensions.width && (e = 2 * this.dimensions.width - e), i < 0 && (i = -i), i > this.dimensions.height && (i = 2 * this.dimensions.height - i), { x: e, y: i };
  }
  /**
   * Apply absorbing boundary conditions (clamp to bounds)
   */
  applyAbsorbingBoundary(t) {
    const e = Math.max(0, Math.min(this.dimensions.width, t.x)), i = Math.max(0, Math.min(this.dimensions.height, t.y));
    return { x: e, y: i };
  }
}
class se extends bo {
  constructor(t, e) {
    let i;
    typeof t == "number" && e !== void 0 ? i = {
      width: t,
      height: e,
      boundaryType: "absorbing",
      enableSpatialIndex: !0,
      maxObjectsPerNode: 10,
      maxTreeDepth: 6
    } : i = t, super(i), this.config = { ...i }, this.quadtree = null, this.distanceFunction = (n, o) => {
      const r = n.x - o.x, a = n.y - o.y;
      return Math.sqrt(r * r + a * a);
    }, this.initializeQuadtree();
  }
  /**
   * Find agents within radius of position
   */
  findNeighbors(t, e, i = {}) {
    const n = performance.now(), o = i.maxResults ?? Number.MAX_SAFE_INTEGER, r = i.includeDistance ?? !1, a = this.config.enableSpatialIndex && this.quadtree ? this.queryQuadtree(t, e) : Array.from(this.agents), c = [], l = [];
    for (const h of a) {
      if (c.length >= o)
        break;
      const d = this.agentPositions.get(h);
      if (!d)
        continue;
      const u = this.distanceFunction(t, d);
      if (u <= e) {
        if (i.filterFn && !i.filterFn(h))
          continue;
        c.push(h), r && l.push(u);
      }
    }
    if (r && l.length > 0) {
      const h = c.map((d, u) => ({
        agent: d,
        distance: l[u] ?? 0
      }));
      h.sort((d, u) => d.distance - u.distance), c.length = 0, l.length = 0;
      for (const d of h)
        c.push(d.agent), l.push(d.distance);
    }
    return {
      items: c,
      distances: r ? l : [],
      queryTime: performance.now() - n
    };
  }
  /**
   * Get agents at specific position (within small tolerance)
   */
  getAgentsAt(t) {
    return this.findNeighbors(t, 1e-3).items;
  }
  /**
   * Set custom distance function
   */
  setDistanceFunction(t) {
    this.distanceFunction = t;
  }
  /**
   * Get Manhattan distance function
   */
  static getManhattanDistance() {
    return (t, e) => Math.abs(t.x - e.x) + Math.abs(t.y - e.y);
  }
  /**
   * Get Euclidean distance function (default)
   */
  static getEuclideanDistance() {
    return (t, e) => {
      const i = t.x - e.x, n = t.y - e.y;
      return Math.sqrt(i * i + n * n);
    };
  }
  /**
   * Get Chebyshev distance function (max of x,y differences)
   */
  static getChebyshevDistance() {
    return (t, e) => Math.max(Math.abs(t.x - e.x), Math.abs(t.y - e.y));
  }
  /**
   * Get current configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Update spatial configuration
   */
  updateConfig(t) {
    Object.assign(this.config, t), ("enableSpatialIndex" in t || "maxObjectsPerNode" in t || "maxTreeDepth" in t) && this.rebuildQuadtree();
  }
  /**
   * Get quadtree statistics
   */
  getQuadtreeStats() {
    return this.quadtree ? this.calculateQuadtreeStats(this.quadtree) : { nodeCount: 0, maxDepth: 0, agentCount: 0 };
  }
  /**
   * Force rebuild of spatial index
   */
  rebuildQuadtree() {
    if (this.config.enableSpatialIndex) {
      this.initializeQuadtree();
      for (const [t, e] of this.agentPositions.entries())
        this.insertIntoQuadtree(t, e);
    }
  }
  /**
   * Check if quadtree needs rebalancing
   */
  needsRebalancing() {
    if (!this.quadtree || !this.config.enableSpatialIndex)
      return !1;
    const t = this.getQuadtreeStats(), e = t.agentCount / t.nodeCount;
    return t.maxDepth > this.config.maxTreeDepth * 1.5 || e < this.config.maxObjectsPerNode * 0.2;
  }
  /**
   * Rebalance quadtree for optimal performance
   */
  rebalanceQuadtree() {
    if (!this.needsRebalancing())
      return;
    const t = [];
    for (const [i, n] of this.agentPositions.entries())
      t.push({ agent: i, position: n });
    this.initializeQuadtree();
    const e = this.sortByMortonCode(t);
    for (const { agent: i, position: n } of e)
      this.insertIntoQuadtree(i, n);
  }
  /**
   * Sort agents by Morton code (Z-order) for better spatial locality
   */
  sortByMortonCode(t) {
    return t.sort((e, i) => {
      const n = this.calculateMortonCode(e.position), o = this.calculateMortonCode(i.position);
      return n - o;
    });
  }
  /**
   * Calculate Morton code (Z-order) for a position
   */
  calculateMortonCode(t) {
    const e = Math.floor(t.x / this.dimensions.width * 65535), i = Math.floor(t.y / this.dimensions.height * 65535);
    let n = 0;
    for (let o = 0; o < 16; o++)
      n |= (e & 1 << o) << o | (i & 1 << o) << o + 1;
    return n;
  }
  /**
   * Merge quadtree nodes if they're underutilized
   */
  tryMergeNode(t) {
    if (!t.children)
      return !1;
    let e = 0;
    for (const i of t.children) {
      if (i.children)
        return !1;
      e += i.agents.length;
    }
    if (e <= this.config.maxObjectsPerNode) {
      t.agents = [];
      for (const i of t.children)
        t.agents.push(...i.agents);
      return t.children = null, !0;
    }
    return !1;
  }
  /**
   * Optimize quadtree by merging underutilized nodes
   */
  optimizeQuadtree() {
    !this.quadtree || !this.config.enableSpatialIndex || this.optimizeNode(this.quadtree);
  }
  /**
   * Recursively optimize quadtree nodes
   */
  optimizeNode(t) {
    if (t.children) {
      for (const e of t.children)
        this.optimizeNode(e);
      this.tryMergeNode(t);
    }
  }
  /**
   * Hook: Handle agent addition
   */
  onAgentAdded(t, e) {
    this.config.enableSpatialIndex && this.quadtree && this.insertIntoQuadtree(t, e);
  }
  /**
   * Hook: Handle agent removal
   */
  onAgentRemoved(t) {
    this.config.enableSpatialIndex && this.quadtree && this.removeFromQuadtree(t);
  }
  /**
   * Hook: Handle agent movement
   */
  onAgentMoved(t, e, i) {
    this.config.enableSpatialIndex && this.quadtree && (this.removeFromQuadtree(t), this.insertIntoQuadtree(t, i));
  }
  /**
   * Initialize quadtree structure
   */
  initializeQuadtree() {
    if (!this.config.enableSpatialIndex) {
      this.quadtree = null;
      return;
    }
    this.quadtree = {
      bounds: {
        x: 0,
        y: 0,
        width: this.dimensions.width,
        height: this.dimensions.height
      },
      agents: [],
      children: null,
      level: 0
    };
  }
  /**
   * Insert agent into quadtree
   */
  insertIntoQuadtree(t, e) {
    this.quadtree && this.insertIntoNode(this.quadtree, t, e);
  }
  /**
   * Remove agent from quadtree
   */
  removeFromQuadtree(t) {
    this.quadtree && this.removeFromNode(this.quadtree, t);
  }
  /**
   * Insert agent into specific quadtree node
   */
  insertIntoNode(t, e, i) {
    if (this.pointInBounds(i, t.bounds)) {
      if (t.children) {
        for (const n of t.children)
          this.insertIntoNode(n, e, i);
        return;
      }
      t.agents.push(e), t.agents.length > this.config.maxObjectsPerNode && t.level < this.config.maxTreeDepth && this.splitNode(t);
    }
  }
  /**
   * Remove agent from quadtree node
   */
  removeFromNode(t, e) {
    const i = t.agents.indexOf(e);
    if (i >= 0)
      return t.agents.splice(i, 1), !0;
    if (t.children) {
      for (const n of t.children)
        if (this.removeFromNode(n, e))
          return !0;
    }
    return !1;
  }
  /**
   * Split quadtree node into four children
   */
  splitNode(t) {
    const { x: e, y: i, width: n, height: o } = t.bounds, r = n / 2, a = o / 2;
    t.children = [
      // Top-left
      {
        bounds: { x: e, y: i, width: r, height: a },
        agents: [],
        children: null,
        level: t.level + 1
      },
      // Top-right
      {
        bounds: { x: e + r, y: i, width: r, height: a },
        agents: [],
        children: null,
        level: t.level + 1
      },
      // Bottom-left
      {
        bounds: { x: e, y: i + a, width: r, height: a },
        agents: [],
        children: null,
        level: t.level + 1
      },
      // Bottom-right
      {
        bounds: {
          x: e + r,
          y: i + a,
          width: r,
          height: a
        },
        agents: [],
        children: null,
        level: t.level + 1
      }
    ];
    for (const c of t.agents) {
      const l = this.agentPositions.get(c);
      if (l) {
        for (const h of t.children)
          if (this.pointInBounds(l, h.bounds)) {
            this.insertIntoNode(h, c, l);
            break;
          }
      }
    }
    t.agents = [];
  }
  /**
   * Query quadtree for agents within radius
   */
  queryQuadtree(t, e) {
    if (!this.quadtree)
      return [];
    const i = [];
    return this.queryNode(this.quadtree, t, e, i), i;
  }
  /**
   * Query specific quadtree node
   */
  queryNode(t, e, i, n) {
    if (this.circleIntersectsBounds(e, i, t.bounds) && (n.push(...t.agents), t.children))
      for (const o of t.children)
        this.queryNode(o, e, i, n);
  }
  /**
   * Check if point is within bounds
   */
  pointInBounds(t, e) {
    return t.x >= e.x && t.x < e.x + e.width && t.y >= e.y && t.y < e.y + e.height;
  }
  /**
   * Check if circle intersects with bounds
   */
  circleIntersectsBounds(t, e, i) {
    const n = Math.max(
      i.x,
      Math.min(t.x, i.x + i.width)
    ), o = Math.max(
      i.y,
      Math.min(t.y, i.y + i.height)
    ), r = t.x - n, a = t.y - o;
    return r * r + a * a <= e * e;
  }
  /**
   * Calculate quadtree statistics
   */
  calculateQuadtreeStats(t) {
    let e = 1, i = t.level, n = t.agents.length;
    if (t.children)
      for (const o of t.children) {
        const r = this.calculateQuadtreeStats(o);
        e += r.nodeCount, i = Math.max(i, r.maxDepth), n += r.agentCount;
      }
    return { nodeCount: e, maxDepth: i, agentCount: n };
  }
}
class Zt extends bo {
  constructor(t, e, i) {
    let n;
    if (typeof t == "number" && e !== void 0) {
      const o = t, r = i || 1;
      n = {
        width: e * r,
        height: o * r,
        boundaryType: "absorbing",
        rows: o,
        cols: e,
        neighborhoodType: "moore",
        allowMultipleOccupancy: !0
      };
    } else
      n = t;
    super(n), this.config = { ...n }, this.agentCoordinates = /* @__PURE__ */ new Map(), this.grid = this.initializeGrid(), this.validateConfiguration();
  }
  /**
   * Find neighbors within radius (in grid cells)
   */
  findNeighbors(t, e, i = {}) {
    const n = performance.now(), o = i.maxResults ?? Number.MAX_SAFE_INTEGER, r = this.positionToGrid(t);
    if (!this.isValidCoordinate(r))
      return {
        items: [],
        distances: [],
        queryTime: performance.now() - n
      };
    const a = [], c = [], l = Math.floor(e);
    for (let h = -l; h <= l; h++)
      for (let d = -l; d <= l && !(a.length >= o); d++) {
        const u = {
          row: r.row + h,
          col: r.col + d
        };
        if (!this.isValidCoordinate(u))
          continue;
        const f = this.gridDistance(r, u);
        if (f > e)
          continue;
        const g = this.grid[u.row]?.[u.col];
        if (g)
          for (const p of g.agents) {
            if (a.length >= o)
              break;
            i.filterFn && !i.filterFn(p) || (a.push(p), i.includeDistance && c.push(f));
          }
      }
    if (i.includeDistance && c.length > 0) {
      const h = a.map((d, u) => ({
        agent: d,
        distance: c[u] ?? 0
      }));
      h.sort((d, u) => d.distance - u.distance), a.length = 0, c.length = 0;
      for (const d of h)
        a.push(d.agent), c.push(d.distance);
    }
    return {
      items: a,
      distances: i.includeDistance ? c : [],
      queryTime: performance.now() - n
    };
  }
  /**
   * Get agents at specific position
   */
  getAgentsAt(t) {
    const e = this.positionToGrid(t);
    if (!this.isValidCoordinate(e))
      return [];
    const i = this.grid[e.row]?.[e.col];
    return i ? Array.from(i.agents) : [];
  }
  /**
   * Get agents in specific grid cell
   */
  getAgentsAtCell(t) {
    if (!this.isValidCoordinate(t))
      return [];
    const e = this.grid[t.row]?.[t.col];
    return e ? Array.from(e.agents) : [];
  }
  /**
   * Get grid coordinate for agent
   */
  getAgentGridCoordinate(t) {
    return this.agentCoordinates.get(t);
  }
  /**
   * Get neighbors of a grid cell
   */
  getCellNeighbors(t) {
    const e = [];
    if (this.config.neighborhoodType === "moore")
      for (let i = -1; i <= 1; i++)
        for (let n = -1; n <= 1; n++) {
          if (i === 0 && n === 0)
            continue;
          const o = {
            row: t.row + i,
            col: t.col + n
          };
          this.isValidCoordinate(o) && e.push(o);
        }
    else {
      const i = [
        { row: -1, col: 0 },
        // North
        { row: 1, col: 0 },
        // South
        { row: 0, col: -1 },
        // West
        { row: 0, col: 1 }
        // East
      ];
      for (const n of i) {
        const o = {
          row: t.row + n.row,
          col: t.col + n.col
        };
        this.isValidCoordinate(o) && e.push(o);
      }
    }
    return e;
  }
  /**
   * Check if cell can accommodate more agents
   */
  canPlaceAgent(t) {
    if (!this.isValidCoordinate(t))
      return !1;
    const e = this.grid[t.row]?.[t.col];
    return e ? this.config.allowMultipleOccupancy ? e.agents.size < e.maxOccupancy : e.agents.size === 0 : !1;
  }
  /**
   * Get empty cells in grid
   */
  getEmptyCells() {
    const t = [];
    for (let e = 0; e < this.config.rows; e++)
      for (let i = 0; i < this.config.cols; i++) {
        const n = { row: e, col: i };
        this.canPlaceAgent(n) && t.push(n);
      }
    return t;
  }
  /**
   * Get grid occupancy statistics
   */
  getOccupancyStats() {
    let t = 0, e = 0, i = 0;
    for (let o = 0; o < this.config.rows; o++)
      for (let r = 0; r < this.config.cols; r++) {
        const a = this.grid[o]?.[r];
        if (!a)
          continue;
        const c = a.agents.size;
        c > 0 && (t++, e += c, i = Math.max(i, c));
      }
    const n = this.config.rows * this.config.cols;
    return {
      totalCells: n,
      occupiedCells: t,
      emptyCells: n - t,
      averageOccupancy: t > 0 ? e / t : 0,
      maxOccupancy: i
    };
  }
  /**
   * Convert position to grid coordinate
   */
  positionToGrid(t) {
    const e = this.dimensions.width / this.config.cols, i = this.dimensions.height / this.config.rows;
    return {
      row: Math.floor(t.y / i),
      col: Math.floor(t.x / e)
    };
  }
  /**
   * Convert grid coordinate to position (center of cell)
   */
  gridToPosition(t) {
    const e = this.dimensions.width / this.config.cols, i = this.dimensions.height / this.config.rows;
    return {
      x: (t.col + 0.5) * e,
      y: (t.row + 0.5) * i
    };
  }
  /**
   * Calculate distance between grid coordinates
   */
  gridDistance(t, e) {
    return this.config.neighborhoodType === "moore" ? Math.max(Math.abs(t.row - e.row), Math.abs(t.col - e.col)) : Math.abs(t.row - e.row) + Math.abs(t.col - e.col);
  }
  /**
   * Get current grid configuration
   */
  getGridConfig() {
    return { ...this.config };
  }
  /**
   * Place agent at specific grid coordinate
   */
  placeAgentAtCell(t, e) {
    if (!this.canPlaceAgent(e))
      return !1;
    this.removeAgentFromGrid(t);
    const i = this.grid[e.row]?.[e.col];
    if (!i)
      return !1;
    i.agents.add(t), this.agentCoordinates.set(t, e);
    const n = this.gridToPosition(e);
    return t.setPosition(n), !0;
  }
  /**
   * Hook: Handle agent addition
   */
  onAgentAdded(t, e) {
    const i = this.positionToGrid(e);
    if (this.isValidCoordinate(i) && this.canPlaceAgent(i)) {
      const n = this.grid[i.row]?.[i.col];
      if (!n)
        throw new Error(
          `Invalid grid cell at ${i.row}, ${i.col}`
        );
      n.agents.add(t), this.agentCoordinates.set(t, i);
      const o = this.gridToPosition(i);
      t.setPosition(o);
    } else
      throw new Error(
        `Cannot place agent at position ${e.x}, ${e.y} - cell occupied or invalid`
      );
  }
  /**
   * Hook: Handle agent removal
   */
  onAgentRemoved(t) {
    this.removeAgentFromGrid(t);
  }
  /**
   * Hook: Handle agent movement
   */
  onAgentMoved(t, e, i) {
    const n = this.positionToGrid(i);
    if (!this.isValidCoordinate(n))
      throw new Error(
        `Invalid grid position: ${n.row}, ${n.col}`
      );
    const o = this.agentCoordinates.get(t);
    if (!o || o.row !== n.row || o.col !== n.col) {
      if (!this.canPlaceAgent(n))
        throw new Error(
          `Cannot move agent to occupied cell: ${n.row}, ${n.col}`
        );
      if (o && this.isValidCoordinate(o)) {
        const c = this.grid[o.row]?.[o.col];
        c && c.agents.delete(t);
      }
      const r = this.grid[n.row]?.[n.col];
      if (!r)
        throw new Error(
          `Invalid grid cell at ${n.row}, ${n.col}`
        );
      r.agents.add(t), this.agentCoordinates.set(t, n);
      const a = this.gridToPosition(n);
      t.setPosition(a);
    }
  }
  /**
   * Initialize grid structure
   */
  initializeGrid() {
    const t = [];
    for (let e = 0; e < this.config.rows; e++) {
      t[e] = [];
      for (let i = 0; i < this.config.cols; i++)
        t[e][i] = {
          coordinate: { row: e, col: i },
          agents: /* @__PURE__ */ new Set(),
          maxOccupancy: this.config.allowMultipleOccupancy ? 10 : 1
          // Default max occupancy
        };
    }
    return t;
  }
  /**
   * Check if grid coordinate is valid
   */
  isValidCoordinate(t) {
    return t.row >= 0 && t.row < this.config.rows && t.col >= 0 && t.col < this.config.cols;
  }
  /**
   * Remove agent from grid
   */
  removeAgentFromGrid(t) {
    const e = this.agentCoordinates.get(t);
    if (e && this.isValidCoordinate(e)) {
      const i = this.grid[e.row]?.[e.col];
      i && i.agents.delete(t);
    }
    this.agentCoordinates.delete(t);
  }
  /**
   * Validate grid configuration
   */
  validateConfiguration() {
    if (this.config.rows <= 0 || this.config.cols <= 0)
      throw new Error("Grid dimensions must be positive");
    if (this.dimensions.width / this.config.cols < 1 || this.dimensions.height / this.config.rows < 1)
      throw new Error("Grid cells are too small for given dimensions");
  }
}
class xo extends st {
  constructor(t) {
    super(), this.agents = /* @__PURE__ */ new Set(), this.stepNumber = 0, this.lastStepTime = 0, this.totalSteps = 0, this.randomSeed = t, this.randomSeed !== void 0 && this.initializeRandom(this.randomSeed);
  }
  /**
   * Add agent to scheduling
   */
  addAgent(t) {
    if (this.agents.has(t))
      throw new Error(`Agent ${t.id} is already scheduled`);
    this.agents.add(t), this.onAgentAdded(t), this.emit("agentAdded", { agent: t, schedulerSize: this.agents.size });
  }
  /**
   * Remove agent from scheduling
   */
  removeAgent(t) {
    return this.agents.has(t) ? (this.agents.delete(t), this.onAgentRemoved(t), this.emit("agentRemoved", { agent: t, schedulerSize: this.agents.size }), !0) : !1;
  }
  /**
   * Get all scheduled agents
   */
  getAgents() {
    return Array.from(this.agents);
  }
  /**
   * Get number of scheduled agents
   */
  getAgentCount() {
    return this.agents.size;
  }
  /**
   * Execute one simulation step
   */
  step() {
    const t = performance.now(), i = this.getActivationOrder().filter((n) => n.isActive());
    this.emit("stepStarted", {
      stepNumber: this.stepNumber,
      agentCount: i.length
    });
    for (const n of i)
      try {
        n.step();
      } catch (o) {
        this.emit("agentStepError", {
          agent: n,
          error: o,
          stepNumber: this.stepNumber
        }), console.warn(`Agent ${n.id} step failed:`, o);
      }
    this.stepNumber++, this.totalSteps++, this.lastStepTime = performance.now() - t, this.emit("stepCompleted", {
      stepNumber: this.stepNumber,
      executionTime: this.lastStepTime,
      agentCount: i.length
    });
  }
  /**
   * Reset scheduler state
   */
  reset() {
    this.stepNumber = 0, this.totalSteps = 0, this.lastStepTime = 0, this.randomSeed !== void 0 && this.initializeRandom(this.randomSeed), this.emit("schedulerReset");
  }
  /**
   * Get current step number
   */
  getCurrentStep() {
    return this.stepNumber;
  }
  /**
   * Get total steps executed
   */
  getTotalSteps() {
    return this.totalSteps;
  }
  /**
   * Get last step execution time in milliseconds
   */
  getLastStepTime() {
    return this.lastStepTime;
  }
  /**
   * Get scheduling statistics
   */
  getStatistics() {
    const t = this.totalSteps > 0 ? this.lastStepTime / this.totalSteps : 0;
    return {
      totalAgents: this.agents.size,
      activeAgents: Array.from(this.agents).filter((e) => e.isActive()).length,
      currentStep: this.stepNumber,
      totalSteps: this.totalSteps,
      lastStepTime: this.lastStepTime,
      averageStepTime: t,
      schedulerType: this.getSchedulerType()
    };
  }
  /**
   * Hook for subclasses when agent is added
   */
  onAgentAdded(t) {
  }
  /**
   * Hook for subclasses when agent is removed
   */
  onAgentRemoved(t) {
  }
  /**
   * Initialize random number generator with seed
   */
  initializeRandom(t) {
    let e = t;
    Math.random = () => (e = (e * 1664525 + 1013904223) % 4294967296, e / 4294967296);
  }
}
class Ji extends xo {
  constructor(t) {
    super(), this.seed = t, this.rngState = t ?? Date.now();
  }
  /**
   * Get agent activation order (implementing abstract method)
   */
  getActivationOrder() {
    return this.schedule(this.getAgents());
  }
  /**
   * Get scheduler type (implementing abstract method)
   */
  getSchedulerType() {
    return this.getType();
  }
  /**
   * Schedule agents in random order
   */
  schedule(t) {
    const e = t.filter((n) => n.isActive());
    if (e.length === 0)
      return [];
    const i = [...e];
    return this.shuffleArray(i), i;
  }
  /**
   * Set random seed for reproducible results
   */
  setSeed(t) {
    this.seed = t, this.rngState = t;
  }
  /**
   * Get current seed
   */
  getSeed() {
    return this.seed;
  }
  /**
   * Reset RNG state to original seed
   */
  resetSeed() {
    this.rngState = this.seed ?? Date.now();
  }
  /**
   * Get scheduler type
   */
  getType() {
    return "random";
  }
  /**
   * Get scheduler configuration
   */
  getConfiguration() {
    return {
      type: this.getType(),
      seed: this.seed,
      currentRngState: this.rngState,
      reproducible: this.seed !== void 0
    };
  }
  /**
   * Shuffle array using Fisher-Yates algorithm with seeded RNG
   */
  shuffleArray(t) {
    for (let e = t.length - 1; e > 0; e--) {
      const i = Math.floor(this.seededRandom() * (e + 1)), n = t[e], o = t[i];
      n !== void 0 && o !== void 0 && (t[e] = o, t[i] = n);
    }
  }
  /**
   * Seeded random number generator (Linear Congruential Generator)
   * Returns value between 0 and 1
   */
  seededRandom() {
    if (this.seed === void 0)
      return R();
    const t = 1664525, e = 1013904223, i = Math.pow(2, 32);
    return this.rngState = (t * this.rngState + e) % i, this.rngState / i;
  }
}
class Vn extends xo {
  constructor(t = "creation", e, i = !1) {
    super(), this.mode = t, this.orderingFunction = e, this.reversed = i, this.creationOrderCache = /* @__PURE__ */ new Map();
  }
  /**
   * Get agent activation order (implementing abstract method)
   */
  getActivationOrder() {
    return this.schedule(this.getAgents());
  }
  /**
   * Get scheduler type (implementing abstract method)
   */
  getSchedulerType() {
    return this.getType();
  }
  /**
   * Schedule agents in sequential order
   */
  schedule(t) {
    const e = t.filter((n) => n.isActive());
    return e.length === 0 ? [] : this.sortAgents([...e]);
  }
  /**
   * Set scheduling mode
   */
  setMode(t, e) {
    this.mode = t, this.orderingFunction = e;
  }
  /**
   * Get current mode
   */
  getMode() {
    return this.mode;
  }
  /**
   * Set reverse order
   */
  setReversed(t) {
    this.reversed = t;
  }
  /**
   * Check if order is reversed
   */
  isReversed() {
    return this.reversed;
  }
  /**
   * Set custom ordering function
   */
  setOrderingFunction(t) {
    this.mode = "custom", this.orderingFunction = t;
  }
  /**
   * Get scheduler type
   */
  getType() {
    return "sequential";
  }
  /**
   * Get scheduler configuration
   */
  getConfiguration() {
    return {
      type: this.getType(),
      mode: this.mode,
      reversed: this.reversed,
      hasCustomFunction: this.orderingFunction !== void 0
    };
  }
  /**
   * Cache agent creation order
   */
  cacheCreationOrder(t) {
    for (let e = 0; e < t.length; e++) {
      const i = t[e];
      i && !this.creationOrderCache.has(i.id) && this.creationOrderCache.set(i.id, e);
    }
  }
  /**
   * Clear creation order cache
   */
  clearCreationOrderCache() {
    this.creationOrderCache.clear();
  }
  /**
   * Sort agents based on current mode
   */
  sortAgents(t) {
    let e;
    switch (this.mode) {
      case "creation":
        e = (i, n) => this.compareByCreationOrder(i, n);
        break;
      case "id":
        e = (i, n) => this.compareById(i, n);
        break;
      case "custom":
        if (!this.orderingFunction)
          throw new Error("Custom ordering function not provided");
        e = this.orderingFunction;
        break;
      default:
        throw new Error(`Unknown scheduling mode: ${this.mode}`);
    }
    return t.sort(e), this.reversed && t.reverse(), t;
  }
  /**
   * Compare agents by creation order
   */
  compareByCreationOrder(t, e) {
    const i = this.creationOrderCache.get(t.id) ?? Number.MAX_SAFE_INTEGER, n = this.creationOrderCache.get(e.id) ?? Number.MAX_SAFE_INTEGER;
    if (i !== n)
      return i - n;
    const o = t.hasOwnProperty("createdAt") ? t.createdAt : 0, r = e.hasOwnProperty("createdAt") ? e.createdAt : 0;
    return o - r;
  }
  /**
   * Compare agents by ID (lexicographic)
   */
  compareById(t, e) {
    return t.id.localeCompare(e.id);
  }
  /**
   * Create common ordering functions
   */
  static createOrderingFunctions() {
    return {
      /**
       * Order by energy level (highest first)
       */
      byEnergyDesc: (t, e) => {
        const i = t.getProperty("energy") ?? 0;
        return (e.getProperty("energy") ?? 0) - i;
      },
      /**
       * Order by energy level (lowest first)
       */
      byEnergyAsc: (t, e) => {
        const i = t.getProperty("energy") ?? 0, n = e.getProperty("energy") ?? 0;
        return i - n;
      },
      /**
       * Order by distance from origin
       */
      byDistanceFromOrigin: (t, e) => {
        const i = Math.sqrt(
          t.position.x * t.position.x + t.position.y * t.position.y
        ), n = Math.sqrt(
          e.position.x * e.position.x + e.position.y * e.position.y
        );
        return i - n;
      },
      /**
       * Order by agent type (if agents have type property)
       */
      byType: (t, e) => {
        const i = t.getProperty("type") ?? "", n = e.getProperty("type") ?? "";
        return i.localeCompare(n);
      },
      /**
       * Order by creation time
       */
      byCreationTime: (t, e) => {
        const i = t.hasOwnProperty("createdAt") ? t.createdAt : 0, n = e.hasOwnProperty("createdAt") ? e.createdAt : 0;
        return i - n;
      },
      /**
       * Random ordering (for sequential scheduler with random element)
       */
      byRandom: () => R() - 0.5
    };
  }
}
class kr extends st {
  constructor(t = {}) {
    super(), this.interactionTypes = /* @__PURE__ */ new Map(), this.interactionCooldowns = /* @__PURE__ */ new Map(), this.config = {
      enableInteractions: !0,
      maxInteractionsPerStep: 1e3,
      interactionCooldown: 100,
      // milliseconds
      enableCollisionDetection: !0,
      collisionRadius: 1,
      ...t
    }, this.stats = {
      totalInteractions: 0,
      successfulInteractions: 0,
      failedInteractions: 0,
      lastStepInteractions: 0
    }, this.registerBuiltInInteractions();
  }
  /**
   * Register a new interaction type
   */
  registerInteraction(t) {
    this.interactionTypes.set(t.id, t), this.emit("interactionRegistered", { interaction: t });
  }
  /**
   * Remove an interaction type
   */
  unregisterInteraction(t) {
    const e = this.interactionTypes.delete(t);
    return e && this.emit("interactionUnregistered", { interactionId: t }), e;
  }
  /**
   * Process interactions for all agents in environment
   */
  processInteractions(t) {
    if (!this.config.enableInteractions)
      return;
    this.stats.lastStepInteractions = 0;
    const i = [...t.getAllAgents()], n = Date.now();
    this.clearExpiredCooldowns(n);
    let o = 0;
    for (const r of i) {
      if (!r.isActive() || this.isOnCooldown(r.id, n))
        continue;
      const a = t.getAgentPosition(r);
      if (!a)
        continue;
      const c = this.getMaxInteractionRange(), l = t.findNeighbors(
        a,
        c,
        { filterFn: (d) => d !== r && d.isActive() }
      ), h = this.findPotentialInteractions(
        r,
        [...l.items],
        // Create mutable copy
        t
      );
      for (const d of h) {
        if (o >= this.config.maxInteractionsPerStep)
          break;
        this.executeInteraction(d).success ? (this.stats.successfulInteractions++, this.setCooldown(r.id, n), o++) : this.stats.failedInteractions++, this.stats.totalInteractions++, this.stats.lastStepInteractions++;
      }
      if (o >= this.config.maxInteractionsPerStep)
        break;
    }
    this.config.enableCollisionDetection && this.processCollisions(t);
  }
  /**
   * Get interaction statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Get current configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Update configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t };
  }
  /**
   * Get all registered interaction types
   */
  getInteractionTypes() {
    return Array.from(this.interactionTypes.values());
  }
  /**
   * Get interaction type by ID
   */
  getInteractionType(t) {
    return this.interactionTypes.get(t);
  }
  /**
   * Reset statistics
   */
  resetStats() {
    this.stats = {
      totalInteractions: 0,
      successfulInteractions: 0,
      failedInteractions: 0,
      lastStepInteractions: 0
    };
  }
  /**
   * Find potential interactions for an agent
   */
  findPotentialInteractions(t, e, i) {
    const n = [], o = i.getAgentPosition(t);
    if (!o)
      return n;
    for (const r of e) {
      const a = i.getAgentPosition(r);
      if (!a)
        continue;
      const c = i.distance(o, a);
      for (const l of this.interactionTypes.values())
        if (c <= l.range && l.canInitiate(t, r)) {
          const h = {
            environment: i,
            distance: c,
            timestamp: Date.now(),
            metadata: {}
          };
          n.push({
            type: l,
            initiator: t,
            target: r,
            context: h
          });
        }
    }
    return n.sort((r, a) => a.type.priority - r.type.priority), n;
  }
  /**
   * Execute a specific interaction
   */
  executeInteraction(t) {
    try {
      const e = t.type.execute(
        t.initiator,
        t.target,
        t.context
      );
      e.success && this.applyInteractionEffects(e.effects);
      const i = {
        type: "interaction",
        timestamp: Date.now(),
        initiator: t.initiator,
        target: t.target,
        interactionType: t.type.id,
        result: {
          success: e.success,
          message: e.message,
          ...e.metadata
        }
      };
      return this.emit("interaction", i), e;
    } catch (e) {
      return {
        success: !1,
        effects: [],
        message: `Interaction failed: ${e instanceof Error ? e.message : "Unknown error"}`,
        metadata: {}
      };
    }
  }
  /**
   * Apply interaction effects to agents
   */
  applyInteractionEffects(t) {
    for (const e of t)
      this.applyEffect(e);
  }
  /**
   * Apply a single effect to an agent
   */
  applyEffect(t) {
    const { targetAgent: e, property: i, newValue: n, effectType: o } = t;
    try {
      switch (o) {
        case "set":
          e.setProperty(i, n);
          break;
        case "add":
          typeof t.oldValue == "number" && typeof n == "number" && e.setProperty(i, t.oldValue + n);
          break;
        case "multiply":
          typeof t.oldValue == "number" && typeof n == "number" && e.setProperty(i, t.oldValue * n);
          break;
        case "min":
          typeof t.oldValue == "number" && typeof n == "number" && e.setProperty(
            i,
            Math.min(t.oldValue, n)
          );
          break;
        case "max":
          typeof t.oldValue == "number" && typeof n == "number" && e.setProperty(
            i,
            Math.max(t.oldValue, n)
          );
          break;
      }
    } catch (r) {
      console.warn(`Failed to apply interaction effect: ${r}`);
    }
  }
  /**
   * Process collision detection and resolution
   */
  processCollisions(t) {
    const i = [...t.getAllAgents()].filter((n) => n.isActive());
    for (let n = 0; n < i.length; n++)
      for (let o = n + 1; o < i.length; o++) {
        const r = i[n], a = i[o];
        if (!r || !a)
          continue;
        const c = t.getAgentPosition(r), l = t.getAgentPosition(a);
        if (!c || !l)
          continue;
        t.distance(c, l) < this.config.collisionRadius && this.resolveCollision(r, a, t);
      }
  }
  /**
   * Resolve collision between two agents
   */
  resolveCollision(t, e, i) {
    this.emit("collision", {
      type: "collision",
      timestamp: Date.now(),
      agent1: t,
      agent2: e,
      environment: i
    });
  }
  /**
   * Check if agent is on interaction cooldown
   */
  isOnCooldown(t, e) {
    const i = this.interactionCooldowns.get(t);
    return i ? e < i : !1;
  }
  /**
   * Set interaction cooldown for agent
   */
  setCooldown(t, e) {
    this.interactionCooldowns.set(
      t,
      e + this.config.interactionCooldown
    );
  }
  /**
   * Clear expired cooldowns
   */
  clearExpiredCooldowns(t) {
    for (const [e, i] of this.interactionCooldowns.entries())
      t >= i && this.interactionCooldowns.delete(e);
  }
  /**
   * Get maximum interaction range from all registered types
   */
  getMaxInteractionRange() {
    let t = 0;
    for (const e of this.interactionTypes.values())
      t = Math.max(t, e.range);
    return t || 10;
  }
  /**
   * Register built-in interaction types
   */
  registerBuiltInInteractions() {
    this.registerInteraction({
      id: "energy_transfer",
      name: "Energy Transfer",
      range: 2,
      priority: 5,
      canInitiate: (t, e) => {
        const i = t.getProperty("energy") ?? 0, n = e.getProperty("energy") ?? 0;
        return i > 50 && n < 50;
      },
      execute: (t, e, i) => {
        const n = t.getProperty("energy") ?? 0, o = e.getProperty("energy") ?? 0, r = Math.min(20, n - 50);
        return {
          success: r > 0,
          effects: [
            {
              targetAgent: t,
              property: "energy",
              oldValue: n,
              newValue: n - r,
              effectType: "set"
            },
            {
              targetAgent: e,
              property: "energy",
              oldValue: o,
              newValue: o + r,
              effectType: "set"
            }
          ],
          message: `Transferred ${r} energy`,
          metadata: { transferAmount: r }
        };
      }
    }), this.registerInteraction({
      id: "information_share",
      name: "Information Sharing",
      range: 3,
      priority: 3,
      canInitiate: (t, e) => {
        const i = t.getProperty("information") ?? 0, n = e.getProperty("information") ?? 0;
        return Math.abs(i - n) > 10;
      },
      execute: (t, e, i) => {
        const n = t.getProperty("information") ?? 0, o = e.getProperty("information") ?? 0, r = (n + o) / 2;
        return {
          success: !0,
          effects: [
            {
              targetAgent: t,
              property: "information",
              oldValue: n,
              newValue: r,
              effectType: "set"
            },
            {
              targetAgent: e,
              property: "information",
              oldValue: o,
              newValue: r,
              effectType: "set"
            }
          ],
          message: "Shared information",
          metadata: { averageInfo: r }
        };
      }
    });
  }
}
class Dr extends st {
  constructor(t = {}) {
    super(), this.agents = /* @__PURE__ */ new Map(), this.agentsByState = /* @__PURE__ */ new Map(), this._objectPool = [], this.agentsByState.set("active", /* @__PURE__ */ new Set()), this.agentsByState.set("dormant", /* @__PURE__ */ new Set()), this.agentsByState.set("destroyed", /* @__PURE__ */ new Set()), this.config = {
      maxAgents: 1e4,
      enablePerformanceMonitoring: !0,
      performanceWarningThreshold: 100,
      // milliseconds
      enableObjectPooling: !1,
      poolSize: 100,
      ...t
    }, this.performanceMetrics = {
      agentCount: 0,
      activeAgents: 0,
      lastStepTime: 0,
      averageStepTime: 0,
      memoryUsage: 0,
      operationsPerSecond: 0
    }, this.stepTimes = [], this.lastStepStart = 0;
  }
  /**
   * Add agent to manager
   */
  addAgent(t) {
    if (this.agents.has(t.id))
      throw new Error(`Agent with ID ${t.id} already exists`);
    if (this.agents.size >= this.config.maxAgents)
      throw new Error(`Maximum agent limit (${this.config.maxAgents}) reached`);
    this.agents.set(t.id, t), this.addToStateIndex(t), t.on("agentActivated", this.handleAgentStateChange.bind(this)), t.on("agentDeactivated", this.handleAgentStateChange.bind(this)), t.on("agentDestroyed", this.handleAgentStateChange.bind(this)), this.updateMetrics(), this.emit("agentAdded", { agent: t });
  }
  /**
   * Remove agent from manager
   */
  removeAgent(t) {
    const e = this.agents.get(t);
    return e ? (this.agents.delete(t), this.removeFromStateIndex(e), e.removeAllListeners(), this.updateMetrics(), this.emit("agentRemoved", { agent: e }), !0) : !1;
  }
  /**
   * Get agent by ID
   */
  getAgent(t) {
    return this.agents.get(t);
  }
  /**
   * Check if agent exists
   */
  hasAgent(t) {
    return this.agents.has(t);
  }
  /**
   * Get all agents
   */
  getAllAgents() {
    return Array.from(this.agents.values());
  }
  /**
   * Get agents by state
   */
  getAgentsByState(t) {
    const e = this.agentsByState.get(t);
    return e ? Array.from(e).map((i) => this.agents.get(i)).filter((i) => i !== void 0) : [];
  }
  /**
   * Get active agents only
   */
  getActiveAgents() {
    return this.getAgentsByState("active");
  }
  /**
   * Get agent count
   */
  getAgentCount() {
    return this.agents.size;
  }
  /**
   * Get active agent count
   */
  getActiveAgentCount() {
    return this.agentsByState.get("active")?.size ?? 0;
  }
  /**
   * Query agents with filters
   */
  queryAgents(t = {}) {
    let e = this.getAllAgents();
    t.state && (e = this.getAgentsByState(t.state)), t.property !== void 0 && (e = e.filter((o) => {
      const r = o.getProperty(t.property);
      return t.propertyValue !== void 0 ? r === t.propertyValue : r !== void 0;
    }));
    const i = t.offset ?? 0, n = t.limit ?? e.length;
    return e.slice(i, i + n);
  }
  /**
   * Add multiple agents efficiently
   */
  addAgents(t) {
    const e = {
      successful: 0,
      failed: 0,
      errors: []
    };
    for (const i of t)
      try {
        this.addAgent(i), e.successful++;
      } catch (n) {
        e.failed++, e.errors.push({
          agentId: i.id,
          error: n instanceof Error ? n.message : "Unknown error"
        });
      }
    return e;
  }
  /**
   * Remove multiple agents efficiently
   */
  removeAgents(t) {
    const e = {
      successful: 0,
      failed: 0,
      errors: []
    };
    for (const i of t)
      try {
        this.removeAgent(i) ? e.successful++ : (e.failed++, e.errors.push({
          agentId: i,
          error: "Agent not found"
        }));
      } catch (n) {
        e.failed++, e.errors.push({
          agentId: i,
          error: n instanceof Error ? n.message : "Unknown error"
        });
      }
    return e;
  }
  /**
   * Step all active agents
   */
  stepAll() {
    this.config.enablePerformanceMonitoring && (this.lastStepStart = performance.now());
    const t = this.getActiveAgents();
    for (const e of t)
      try {
        e.step();
      } catch (i) {
        console.error(`Error stepping agent ${e.id}:`, i);
      }
    this.config.enablePerformanceMonitoring && this.recordStepTime();
  }
  /**
   * Clear all agents
   */
  clear() {
    const t = Array.from(this.agents.keys());
    this.removeAgents(t);
  }
  /**
   * Get performance metrics
   */
  getPerformanceMetrics() {
    return { ...this.performanceMetrics };
  }
  /**
   * Get manager configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Get object pool size (for future optimization)
   */
  getObjectPoolSize() {
    return this._objectPool.length;
  }
  /**
   * Update manager configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t };
  }
  /**
   * Create iterator for efficient processing
   */
  *iterateAgents(t) {
    const e = t ? this.getAgentsByState(t) : this.getAllAgents();
    for (const i of e)
      yield i;
  }
  /**
   * Create async iterator for non-blocking processing
   */
  async *iterateAgentsAsync(t, e = 100, i = 0) {
    const n = t ? this.getAgentsByState(t) : this.getAllAgents();
    for (let o = 0; o < n.length; o += e)
      yield n.slice(o, o + e), i > 0 && o + e < n.length && await new Promise((a) => setTimeout(a, i));
  }
  /**
   * Handle agent state changes
   */
  handleAgentStateChange(t) {
    const e = t.agent;
    this.removeFromStateIndex(e), this.addToStateIndex(e), this.updateMetrics();
  }
  /**
   * Add agent to state index
   */
  addToStateIndex(t) {
    const e = t.currentState, i = this.agentsByState.get(e);
    i && i.add(t.id);
  }
  /**
   * Remove agent from state index
   */
  removeFromStateIndex(t) {
    for (const e of this.agentsByState.values())
      e.delete(t.id);
  }
  /**
   * Update performance metrics
   */
  updateMetrics() {
    this.performanceMetrics = {
      ...this.performanceMetrics,
      agentCount: this.agents.size,
      activeAgents: this.getActiveAgentCount(),
      memoryUsage: this.estimateMemoryUsage()
    };
  }
  /**
   * Record step execution time
   */
  recordStepTime() {
    const t = performance.now() - this.lastStepStart;
    this.stepTimes.push(t), this.stepTimes.length > 100 && this.stepTimes.shift();
    const e = this.stepTimes.reduce((i, n) => i + n, 0) / this.stepTimes.length;
    this.performanceMetrics = {
      ...this.performanceMetrics,
      lastStepTime: t,
      averageStepTime: e,
      operationsPerSecond: t > 0 ? 1e3 / t : 0
    }, t > this.config.performanceWarningThreshold && this.emitPerformanceWarning(
      "stepTime",
      t,
      this.config.performanceWarningThreshold
    );
  }
  /**
   * Estimate memory usage
   */
  estimateMemoryUsage() {
    return this.agents.size * 1024;
  }
  /**
   * Emit performance warning
   */
  emitPerformanceWarning(t, e, i) {
    const n = {
      type: "performanceWarning",
      timestamp: Date.now(),
      metric: t,
      value: e,
      threshold: i,
      message: `Performance warning: ${t} (${e.toFixed(2)}) exceeded threshold (${i})`
    };
    this.emit("performanceWarning", n);
  }
  /**
   * Reset the agent manager to initial state
   */
  reset() {
    this.agents.clear();
    for (const t of this.agentsByState.values())
      t.clear();
    this.performanceMetrics = {
      agentCount: 0,
      activeAgents: 0,
      lastStepTime: 0,
      averageStepTime: 0,
      memoryUsage: 0,
      operationsPerSecond: 0
    }, this.stepTimes = [], this.lastStepStart = 0, this._objectPool = [];
  }
}
var ot = /* @__PURE__ */ ((s) => (s.SUPPORTIVE = "supportive", s.EXPLOITATIVE = "exploitative", s.ECONOMIC = "economic", s))(ot || {});
class Zi extends st {
  constructor(t = {}) {
    super(), this.adjacencyList = /* @__PURE__ */ new Map(), this.connections = /* @__PURE__ */ new Map(), this.incomingConnections = /* @__PURE__ */ new Map(), this.connectionIdCounter = 0, this.statsCache = null, this.config = {
      maxConnections: 50,
      connectionDecayRate: 0.01,
      minConnectionWeight: 0.1,
      enableAutoDecay: !0,
      proximityRadius: 10,
      similarityThreshold: 0.5,
      ...t
    };
  }
  /**
   * Add a connection between two agents
   */
  addConnection(t, e, i, n = 0.5, o = {}) {
    if (t === e)
      return null;
    if ((this.adjacencyList.get(t)?.size ?? 0) >= this.config.maxConnections)
      return this.emit("connectionLimitReached", {
        agent: t,
        limit: this.config.maxConnections
      }), null;
    if (this.hasConnection(t, e))
      return null;
    const a = {
      id: `conn_${++this.connectionIdCounter}`,
      source: t,
      target: e,
      type: i,
      weight: Math.max(0, Math.min(1, n)),
      createdAt: Date.now(),
      lastInteraction: Date.now(),
      metadata: o
    };
    return this.adjacencyList.has(t) || this.adjacencyList.set(t, /* @__PURE__ */ new Set()), this.adjacencyList.get(t).add(a), this.incomingConnections.has(e) || this.incomingConnections.set(e, /* @__PURE__ */ new Set()), this.incomingConnections.get(e).add(a), this.connections.set(a.id, a), this.statsCache = null, this.emit("connectionAdded", { connection: a }), a;
  }
  /**
   * Remove a connection
   */
  removeConnection(t) {
    const e = this.connections.get(t);
    return e ? (this.adjacencyList.get(e.source)?.delete(e), this.incomingConnections.get(e.target)?.delete(e), this.connections.delete(t), this.statsCache = null, this.emit("connectionRemoved", { connection: e }), !0) : !1;
  }
  /**
   * Get all connections for an agent
   */
  getConnections(t) {
    return Array.from(this.adjacencyList.get(t) ?? []);
  }
  /**
   * Get incoming connections for an agent
   */
  getIncomingConnections(t) {
    return Array.from(this.incomingConnections.get(t) ?? []);
  }
  /**
   * Check if connection exists between agents
   */
  hasConnection(t, e) {
    const i = this.adjacencyList.get(t);
    if (!i)
      return !1;
    for (const n of i)
      if (n.target === e)
        return !0;
    return !1;
  }
  /**
   * Get connection between two agents
   */
  getConnection(t, e) {
    const i = this.adjacencyList.get(t);
    if (i) {
      for (const n of i)
        if (n.target === e)
          return n;
    }
  }
  /**
   * Update connection weight
   */
  updateConnectionWeight(t, e) {
    const i = this.connections.get(t);
    if (!i)
      return !1;
    const n = i.weight;
    return i.weight = Math.max(0, Math.min(1, i.weight + e)), i.lastInteraction = Date.now(), i.weight < this.config.minConnectionWeight ? (this.removeConnection(t), !0) : (this.emit("connectionWeightChanged", {
      connection: i,
      oldWeight: n,
      newWeight: i.weight
    }), !0);
  }
  /**
   * Strengthen connection based on interaction
   */
  strengthenConnection(t, e, i = 0.1) {
    const n = this.getConnection(t, e);
    return n ? this.updateConnectionWeight(n.id, Math.abs(i)) : !1;
  }
  /**
   * Weaken connection
   */
  weakenConnection(t, e, i = 0.1) {
    const n = this.getConnection(t, e);
    return n ? this.updateConnectionWeight(n.id, -Math.abs(i)) : !1;
  }
  /**
   * Apply decay to all connections
   */
  applyDecay() {
    if (!this.config.enableAutoDecay)
      return;
    const t = [];
    for (const [e, i] of this.connections) {
      const o = (Date.now() - i.lastInteraction) / (1e3 * 60 * 60), r = this.config.connectionDecayRate * o;
      i.weight = Math.max(0, i.weight - r), i.weight < this.config.minConnectionWeight && t.push(e);
    }
    for (const e of t)
      this.removeConnection(e);
  }
  /**
   * Get agent degree (number of connections)
   */
  getDegree(t) {
    const e = this.adjacencyList.get(t)?.size ?? 0, i = this.incomingConnections.get(t)?.size ?? 0;
    return {
      in: i,
      out: e,
      total: i + e
    };
  }
  /**
   * Find shortest path between agents (BFS)
   */
  findPath(t, e) {
    if (t === e)
      return { found: !0, path: [t], distance: 0, hops: 0 };
    const i = /* @__PURE__ */ new Set(), n = [{ agent: t, path: [t], distance: 0 }];
    for (; n.length > 0; ) {
      const o = n.shift();
      if (i.has(o.agent))
        continue;
      i.add(o.agent);
      const r = this.adjacencyList.get(o.agent) ?? [];
      for (const a of r) {
        if (a.target === e) {
          const c = [...o.path, e];
          return {
            found: !0,
            path: c,
            distance: o.distance + a.weight,
            hops: c.length - 1
          };
        }
        i.has(a.target) || n.push({
          agent: a.target,
          path: [...o.path, a.target],
          distance: o.distance + a.weight
        });
      }
    }
    return { found: !1, path: [], distance: 1 / 0, hops: -1 };
  }
  /**
   * Get network statistics
   */
  getNetworkAnalysis() {
    if (this.statsCache)
      return this.statsCache;
    const t = /* @__PURE__ */ new Set();
    let e = 0;
    for (const [u, f] of this.adjacencyList)
      t.add(u), e += f.size;
    for (const [u] of this.incomingConnections)
      t.add(u);
    const i = t.size, n = this.connections.size, o = i > 0 ? e / i : 0, r = i * (i - 1), a = r > 0 ? n / r : 0;
    let c = 0, l = 0;
    for (const u of t) {
      const f = this.getConnections(u).map((p) => p.target), g = f.length;
      if (g >= 2) {
        l += g * (g - 1) / 2;
        for (let p = 0; p < f.length; p++)
          for (let m = p + 1; m < f.length; m++)
            this.hasConnection(f[p], f[m]) && c++;
      }
    }
    const h = l > 0 ? 3 * c / l : 0, d = this.countComponents(t);
    return this.statsCache = {
      nodeCount: i,
      edgeCount: n,
      averageDegree: o,
      density: a,
      clustering: h,
      components: d
    }, this.statsCache;
  }
  /**
   * Get total number of connections in the network
   */
  getConnectionCount() {
    return this.connections.size;
  }
  /**
   * Count connected components
   */
  countComponents(t) {
    const e = /* @__PURE__ */ new Set();
    let i = 0;
    for (const n of t)
      e.has(n) || (i++, this.dfsVisit(n, e));
    return i;
  }
  /**
   * DFS visit for component counting
   */
  dfsVisit(t, e) {
    e.add(t);
    const i = this.adjacencyList.get(t) ?? [];
    for (const o of i)
      e.has(o.target) || this.dfsVisit(o.target, e);
    const n = this.incomingConnections.get(t) ?? [];
    for (const o of n)
      e.has(o.source) || this.dfsVisit(o.source, e);
  }
  /**
   * Clear all connections
   */
  clear() {
    this.adjacencyList.clear(), this.connections.clear(), this.incomingConnections.clear(), this.connectionIdCounter = 0, this.statsCache = null, this.emit("networkCleared");
  }
  /**
   * Get current configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Update configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t }, this.emit("configurationChanged", { config: this.config });
  }
  /**
   * Get all connections in the network
   */
  getAllConnections() {
    return Array.from(this.connections.values());
  }
  /**
   * Get connection by ID
   */
  getConnectionById(t) {
    return this.connections.get(t);
  }
}
class su extends st {
  constructor(t, e = {}) {
    super(), this.network = t, this.influenceRules = /* @__PURE__ */ new Map(), this.currentCascade = /* @__PURE__ */ new Set(), this.config = {
      propagationRate: 0.5,
      resistanceFactor: 0.3,
      connectionTypeWeights: {
        [ot.SUPPORTIVE]: 1,
        [ot.EXPLOITATIVE]: -0.5,
        [ot.ECONOMIC]: 0.3
      },
      minInfluenceThreshold: 0.1,
      maxInfluenceDistance: 3,
      ...e
    }, this.stats = {
      totalPropagations: 0,
      successfulInfluences: 0,
      blockedByResistance: 0,
      cascadesTriggered: 0
    };
  }
  /**
   * Register an influence rule for a property
   */
  registerInfluenceRule(t) {
    this.influenceRules.set(t.property, t), this.emit("ruleRegistered", { rule: t });
  }
  /**
   * Remove influence rule
   */
  removeInfluenceRule(t) {
    const e = this.influenceRules.delete(t);
    return e && this.emit("ruleRemoved", { property: t }), e;
  }
  /**
   * Propagate influence from one agent to its network
   */
  propagateInfluence(t, e, i) {
    const n = `${t.id}-${e}`;
    if (this.currentCascade.has(n))
      return 0;
    this.currentCascade.add(n), this.stats.totalPropagations++;
    const o = t.getProperty(e);
    if (o === void 0)
      return this.currentCascade.delete(n), 0;
    const r = this.network.getConnections(t.id);
    let a = 0;
    for (const c of r) {
      const l = i.get(c.target);
      if (!l)
        continue;
      this.influenceAgent(
        t,
        l,
        e,
        o,
        c
      ) && (a++, this.stats.successfulInfluences++, this.shouldCascade(e) && (this.stats.cascadesTriggered++, a += this.propagateInfluence(l, e, i)));
    }
    return this.currentCascade.delete(n), a;
  }
  /**
   * Propagate all registered properties through network
   */
  propagateAll(t) {
    this.currentCascade.clear();
    for (const [e] of this.influenceRules)
      for (const i of t.values())
        this.propagateInfluence(i, e, t);
  }
  /**
   * Calculate aggregate influence on an agent
   */
  calculateAggregateInfluence(t, e, i) {
    const n = this.influenceRules.get(e);
    if (!n)
      return null;
    const o = this.network.getIncomingConnections(t.id);
    if (o.length === 0)
      return null;
    const r = [];
    for (const c of o) {
      const l = i.get(c.source);
      if (!l)
        continue;
      const h = l.getProperty(e);
      if (h === void 0)
        continue;
      const d = this.calculateInfluenceWeight(c);
      d > this.config.minInfluenceThreshold && r.push({ value: h, weight: d });
    }
    if (r.length === 0)
      return null;
    const a = t.getProperty(e);
    return a === void 0 ? null : this.aggregateInfluences(a, r, n);
  }
  /**
   * Influence a single agent
   */
  influenceAgent(t, e, i, n, o) {
    const r = this.influenceRules.get(i);
    if (!r)
      return !1;
    const a = e.getProperty(i);
    if (a === void 0)
      return !1;
    const c = this.calculateInfluenceWeight(o);
    if (c < this.config.minInfluenceThreshold)
      return !1;
    const l = r.resistance ?? this.config.resistanceFactor;
    if (R() < l)
      return this.stats.blockedByResistance++, !1;
    const h = this.calculateInfluencedValue(
      a,
      n,
      c,
      r
    );
    if (h !== a) {
      e.setProperty(i, h);
      const d = {
        source: t.id,
        target: e.id,
        property: i,
        oldValue: a,
        newValue: h,
        influenceStrength: c,
        connectionType: o.type
      };
      return this.emit("agentInfluenced", d), !0;
    }
    return !1;
  }
  /**
   * Calculate influence weight based on connection
   */
  calculateInfluenceWeight(t) {
    const e = this.config.connectionTypeWeights[t.type], i = this.calculateTimeFactor(t.lastInteraction);
    return Math.abs(
      t.weight * e * this.config.propagationRate * i
    );
  }
  /**
   * Calculate time-based influence factor
   */
  calculateTimeFactor(t) {
    const e = (Date.now() - t) / 36e5;
    return Math.exp(-e / 24);
  }
  /**
   * Calculate influenced value based on rule type
   */
  calculateInfluencedValue(t, e, i, n) {
    if (typeof t == "number" && typeof e == "number") {
      const o = e - t;
      return t + o * i;
    }
    return typeof t == "boolean" && typeof e == "boolean" || typeof t == "string" && typeof e == "string" ? i > 0.5 ? e : t : n.customFunction ? n.customFunction(t, [
      { value: e, weight: i }
    ]) : t;
  }
  /**
   * Aggregate multiple influences
   */
  aggregateInfluences(t, e, i) {
    if (i.customFunction)
      return i.customFunction(t, e);
    switch (i.influenceType) {
      case "average":
        return this.averageInfluence(t, e);
      case "majority":
        return this.majorityInfluence(t, e);
      case "strongest":
        return this.strongestInfluence(t, e);
      default:
        return t;
    }
  }
  /**
   * Average influence aggregation
   */
  averageInfluence(t, e) {
    if (typeof t == "number") {
      let i = 0, n = 0;
      for (const o of e)
        typeof o.value == "number" && (i += o.value * o.weight, n += o.weight);
      return n > 0 ? i / n : t;
    }
    return this.strongestInfluence(t, e);
  }
  /**
   * Majority vote influence
   */
  majorityInfluence(t, e) {
    const i = /* @__PURE__ */ new Map();
    for (const r of e) {
      const a = i.get(r.value) ?? 0;
      i.set(r.value, a + r.weight);
    }
    let n = 0, o = t;
    for (const [r, a] of i)
      a > n && (n = a, o = r);
    return o;
  }
  /**
   * Strongest influence wins
   */
  strongestInfluence(t, e) {
    let i = 0, n = t;
    for (const o of e)
      o.weight > i && (i = o.weight, n = o.value);
    return n;
  }
  /**
   * Check if property should cascade
   */
  shouldCascade(t) {
    return this.influenceRules.get(t)?.influenceType !== "custom";
  }
  /**
   * Get influence statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Reset statistics
   */
  resetStats() {
    this.stats = {
      totalPropagations: 0,
      successfulInfluences: 0,
      blockedByResistance: 0,
      cascadesTriggered: 0
    };
  }
  /**
   * Get current configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Update configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t }, this.emit("configurationChanged", { config: this.config });
  }
}
class ou extends st {
  constructor(t, e = {}) {
    super(), this.network = t, this.interactionHistory = /* @__PURE__ */ new Map(), this.similarityProperties = ["type", "energy", "information"], this.config = {
      proximityRadius: 5,
      similarityThreshold: 0.7,
      interactionMemory: 10,
      connectionProbability: {
        proximity: 0.3,
        similarity: 0.5,
        interaction: 0.7
      },
      connectionTypeRules: {
        supportiveThreshold: 0.6,
        exploitativeThreshold: 0.3
      },
      ...e
    }, this.stats = {
      connectionsFormed: 0,
      connectionsFailed: 0,
      proximityTriggers: 0,
      similarityTriggers: 0,
      interactionTriggers: 0
    };
  }
  /**
   * Process network formation for all agents
   */
  processFormation(t, e) {
    const i = Array.from(t.values());
    for (const n of i)
      this.processAgentConnections(n, t, e);
    this.network.applyDecay(), this.cleanInteractionHistory();
  }
  /**
   * Process connections for a single agent
   */
  processAgentConnections(t, e, i) {
    i.getAgentPosition(t) && (this.checkProximityConnections(t, e, i), this.checkSimilarityConnections(t, e), this.processInteractionConnections(t));
  }
  /**
   * Check for proximity-based connections
   */
  checkProximityConnections(t, e, i) {
    const n = i.getAgentPosition(t);
    if (!n)
      return;
    const o = i.findNeighbors(
      n,
      this.config.proximityRadius,
      { filterFn: (r) => r.id !== t.id }
    );
    for (const r of o.items)
      if (!this.network.hasConnection(t.id, r.id) && R() < this.config.connectionProbability.proximity) {
        this.stats.proximityTriggers++;
        const a = this.determineConnectionType(t, r), c = this.network.addConnection(
          t.id,
          r.id,
          a,
          0.3,
          // Initial weak connection
          { trigger: "proximity" }
        );
        c ? (this.stats.connectionsFormed++, this.emit("connectionFormed", {
          connection: c,
          trigger: "proximity",
          agents: { source: t, target: r }
        })) : this.stats.connectionsFailed++;
      }
  }
  /**
   * Check for similarity-based connections
   */
  checkSimilarityConnections(t, e) {
    const i = [];
    for (const n of e.values()) {
      if (n.id === t.id || this.network.hasConnection(t.id, n.id))
        continue;
      const o = this.calculateSimilarity(t, n);
      o >= this.config.similarityThreshold && i.push({ agent: n, similarity: o });
    }
    i.sort((n, o) => o.similarity - n.similarity);
    for (let n = 0; n < Math.min(3, i.length); n++) {
      const o = i[n];
      if (R() < this.config.connectionProbability.similarity) {
        this.stats.similarityTriggers++;
        const r = this.determineConnectionType(
          t,
          o.agent
        ), a = this.network.addConnection(
          t.id,
          o.agent.id,
          r,
          o.similarity * 0.5,
          // Weight based on similarity
          { trigger: "similarity", similarity: o.similarity }
        );
        a ? (this.stats.connectionsFormed++, this.emit("connectionFormed", {
          connection: a,
          trigger: "similarity",
          agents: { source: t, target: o.agent }
        })) : this.stats.connectionsFailed++;
      }
    }
  }
  /**
   * Process interaction-based connections
   */
  processInteractionConnections(t) {
    const e = this.interactionHistory.get(t.id);
    if (!e || e.length === 0)
      return;
    const i = /* @__PURE__ */ new Map();
    for (const n of e) {
      const o = i.get(n.agentId) ?? {
        positive: 0,
        negative: 0,
        total: 0,
        avgStrength: 0
      };
      o.total++, n.outcome === "positive" && o.positive++, n.outcome === "negative" && o.negative++, o.avgStrength = (o.avgStrength * (o.total - 1) + n.strength) / o.total, i.set(n.agentId, o);
    }
    for (const [n, o] of i)
      if (this.network.hasConnection(t.id, n))
        o.positive / o.total > 0.5 ? this.network.strengthenConnection(
          t.id,
          n,
          0.1 * o.avgStrength
        ) : this.network.weakenConnection(
          t.id,
          n,
          0.1 * o.avgStrength
        );
      else if (o.total >= 3 && R() < this.config.connectionProbability.interaction) {
        this.stats.interactionTriggers++;
        const r = this.determineConnectionTypeFromHistory(o), a = this.network.addConnection(
          t.id,
          n,
          r,
          o.avgStrength,
          {
            trigger: "interaction",
            positiveRatio: o.positive / o.total,
            interactions: o.total
          }
        );
        a ? (this.stats.connectionsFormed++, this.emit("connectionFormed", {
          connection: a,
          trigger: "interaction",
          interactionData: o
        })) : this.stats.connectionsFailed++;
      }
  }
  /**
   * Record an interaction between agents
   */
  recordInteraction(t, e, i, n = 1) {
    this.interactionHistory.has(t) || this.interactionHistory.set(t, []);
    const o = this.interactionHistory.get(t);
    o.push({
      agentId: e,
      timestamp: Date.now(),
      outcome: i,
      strength: Math.max(0, Math.min(1, n))
    }), o.length > this.config.interactionMemory && o.shift(), this.interactionHistory.has(e) || this.interactionHistory.set(e, []);
    const r = this.interactionHistory.get(e);
    r.push({
      agentId: t,
      timestamp: Date.now(),
      outcome: i,
      strength: Math.max(0, Math.min(1, n))
    }), r.length > this.config.interactionMemory && r.shift(), this.emit("interactionRecorded", {
      source: t,
      target: e,
      outcome: i,
      strength: n
    });
  }
  /**
   * Calculate similarity between two agents
   */
  calculateSimilarity(t, e) {
    let i = 0, n = 0;
    for (const o of this.similarityProperties) {
      const r = t.getProperty(o), a = e.getProperty(o);
      if (r !== void 0 && a !== void 0)
        if (n++, typeof r == "number" && typeof a == "number") {
          const c = Math.max(Math.abs(r), Math.abs(a));
          c > 0 ? i += 1 - Math.abs(r - a) / c : i += 1;
        } else
          r === a && (i += 1);
    }
    return n > 0 ? i / n : 0;
  }
  /**
   * Determine connection type based on agent properties
   */
  determineConnectionType(t, e) {
    const i = t.getProperty("energy") ?? 50, n = e.getProperty("energy") ?? 50;
    if (i < 30 && n > 70)
      return ot.EXPLOITATIVE;
    const o = t.getProperty("wealth") ?? 0, r = e.getProperty("wealth") ?? 0;
    return o > 0 && r > 0 ? ot.ECONOMIC : ot.SUPPORTIVE;
  }
  /**
   * Determine connection type from interaction history
   */
  determineConnectionTypeFromHistory(t) {
    const e = t.positive / t.total;
    return e >= this.config.connectionTypeRules.supportiveThreshold ? ot.SUPPORTIVE : e <= this.config.connectionTypeRules.exploitativeThreshold ? ot.EXPLOITATIVE : ot.ECONOMIC;
  }
  /**
   * Clean old interaction history
   */
  cleanInteractionHistory() {
    const t = Date.now(), e = 24 * 60 * 60 * 1e3;
    for (const [i, n] of this.interactionHistory) {
      const o = n.filter(
        (r) => t - r.timestamp < e
      );
      o.length === 0 ? this.interactionHistory.delete(i) : o.length < n.length && this.interactionHistory.set(i, o);
    }
  }
  /**
   * Set properties to consider for similarity
   */
  setSimilarityProperties(t) {
    this.similarityProperties = [...t], this.emit("similarityPropertiesChanged", { properties: t });
  }
  /**
   * Get current statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Reset statistics
   */
  resetStats() {
    this.stats = {
      connectionsFormed: 0,
      connectionsFailed: 0,
      proximityTriggers: 0,
      similarityTriggers: 0,
      interactionTriggers: 0
    };
  }
  /**
   * Get configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Update configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t }, this.emit("configurationChanged", { config: this.config });
  }
  /**
   * Clear all interaction history
   */
  clearHistory() {
    this.interactionHistory.clear(), this.emit("historyCleared");
  }
}
var U = /* @__PURE__ */ ((s) => (s.SUCCESS = "success", s.FAILURE = "failure", s.RUNNING = "running", s))(U || {});
class de {
  constructor(t) {
    this.parent = null, this.name = t;
  }
  /**
   * Reset node state
   */
  reset() {
  }
  /**
   * Get node name
   */
  getName() {
    return this.name;
  }
  /**
   * Set parent node
   */
  setParent(t) {
    this.parent = t;
  }
}
class wn extends de {
  constructor() {
    super(...arguments), this.children = [];
  }
  /**
   * Add child node
   */
  addChild(t) {
    return t.setParent(this), this.children.push(t), this;
  }
  /**
   * Remove child node
   */
  removeChild(t) {
    const e = this.children.indexOf(t);
    return e >= 0 ? (this.children.splice(e, 1), !0) : !1;
  }
  /**
   * Get all children
   */
  getChildren() {
    return this.children;
  }
  /**
   * Reset all children
   */
  reset() {
    super.reset();
    for (const t of this.children)
      t.reset();
  }
}
class wo extends de {
  constructor() {
    super(...arguments), this.child = null;
  }
  /**
   * Set the child node
   */
  setChild(t) {
    return this.child && this.child.setParent(null), t.setParent(this), this.child = t, this;
  }
  /**
   * Get child node
   */
  getChild() {
    return this.child;
  }
  /**
   * Reset child
   */
  reset() {
    super.reset(), this.child?.reset();
  }
}
class ai extends wn {
  constructor(t = "Sequence") {
    super(t), this.currentIndex = 0;
  }
  execute(t) {
    for (; this.currentIndex < this.children.length; ) {
      const i = this.children[this.currentIndex].execute(t);
      if (i === "running")
        return "running";
      if (i === "failure")
        return this.currentIndex = 0, "failure";
      this.currentIndex++;
    }
    return this.currentIndex = 0, "success";
  }
  reset() {
    super.reset(), this.currentIndex = 0;
  }
}
class tn extends wn {
  constructor(t = "Selector") {
    super(t), this.currentIndex = 0;
  }
  execute(t) {
    for (; this.currentIndex < this.children.length; ) {
      const i = this.children[this.currentIndex].execute(t);
      if (i === "running")
        return "running";
      if (i === "success")
        return this.currentIndex = 0, "success";
      this.currentIndex++;
    }
    return this.currentIndex = 0, "failure";
  }
  reset() {
    super.reset(), this.currentIndex = 0;
  }
}
class ru extends wn {
  constructor(t = "Parallel", e = 1, i = 1) {
    super(t), this.successThreshold = e, this.failureThreshold = i;
  }
  execute(t) {
    let e = 0, i = 0, n = 0;
    for (const o of this.children)
      switch (o.execute(t)) {
        case "success":
          e++;
          break;
        case "failure":
          i++;
          break;
        case "running":
          n++;
          break;
      }
    return e >= this.successThreshold ? "success" : i >= this.failureThreshold ? "failure" : n > 0 ? "running" : "failure";
  }
}
class au extends wo {
  constructor(t = "Inverter") {
    super(t);
  }
  execute(t) {
    if (!this.child)
      return "failure";
    const e = this.child.execute(t);
    switch (e) {
      case "success":
        return "failure";
      case "failure":
        return "success";
      default:
        return e;
    }
  }
}
class cu extends wo {
  constructor(t = "Repeater", e = -1) {
    super(t), this.currentRepeats = 0, this.maxRepeats = e;
  }
  execute(t) {
    return this.child ? this.maxRepeats > 0 && this.currentRepeats >= this.maxRepeats ? (this.currentRepeats = 0, "success") : (this.child.execute(t) === "running" || (this.currentRepeats++, this.maxRepeats < 0), "running") : "failure";
  }
  reset() {
    super.reset(), this.currentRepeats = 0;
  }
}
class xe extends de {
  constructor(t, e) {
    super(t), this.condition = e;
  }
  execute(t) {
    return this.condition(t) ? "success" : "failure";
  }
}
class ut extends de {
  constructor(t, e) {
    super(t), this.action = e;
  }
  execute(t) {
    return this.action(t);
  }
}
class lu extends de {
  constructor(t = "Wait", e) {
    super(t), this.elapsedTime = 0, this.duration = e;
  }
  execute(t) {
    return this.elapsedTime += t.deltaTime, this.elapsedTime >= this.duration ? (this.elapsedTime = 0, "success") : "running";
  }
  reset() {
    super.reset(), this.elapsedTime = 0;
  }
}
class Pi {
  constructor(t) {
    this.root = null, this.blackboard = /* @__PURE__ */ new Map(), t && (t instanceof de ? this.root = t : t.execute && typeof t.execute == "function" && (this.root = new ut(t.id || t.name || "SimpleNode", t.execute)));
  }
  /**
   * Set the root node of the tree
   */
  setRoot(t) {
    this.root = t;
  }
  /**
   * Execute the behavior tree
   */
  execute(t, e) {
    if (!this.root)
      return "failure";
    const i = {
      agent: t,
      deltaTime: e || 0.016,
      blackboard: this.blackboard
    }, n = this.root.execute(i);
    return n === "success" ? { status: "success" } : n === "failure" ? { status: "failure" } : n === "running" ? { status: "running" } : n;
  }
  /**
   * Reset the behavior tree
   */
  reset() {
    this.root?.reset(), this.blackboard.clear();
  }
  /**
   * Get blackboard value
   */
  getBlackboardValue(t) {
    return this.blackboard.get(t);
  }
  /**
   * Set blackboard value
   */
  setBlackboardValue(t, e) {
    this.blackboard.set(t, e);
  }
  /**
   * Clear blackboard
   */
  clearBlackboard() {
    this.blackboard.clear();
  }
  /**
   * Create a behavior tree from JSON configuration
   */
  static fromJSON(t) {
    return new Pi();
  }
}
class Ri {
  /**
   * Move towards a target position
   */
  static moveToPosition(t, e = 1) {
    return new ut("MoveToPosition", (i) => {
      const n = i.agent, o = n.position, r = t.x - o.x, a = t.y - o.y, c = Math.sqrt(r * r + a * a);
      if (c < 0.1)
        return U.SUCCESS;
      const l = r / c * e * i.deltaTime, h = a / c * e * i.deltaTime;
      return n.setPosition({
        x: o.x + l,
        y: o.y + h
      }), U.RUNNING;
    });
  }
  /**
   * Wander randomly
   */
  static wander(t = 1) {
    return new ut("Wander", (e) => {
      const i = e.agent;
      let n = e.blackboard.get("wanderTarget");
      if (!n) {
        const d = R() * Math.PI * 2, u = 5 + R() * 10;
        n = {
          x: i.position.x + Math.cos(d) * u,
          y: i.position.y + Math.sin(d) * u
        }, e.blackboard.set("wanderTarget", n);
      }
      const o = i.position, r = n.x - o.x, a = n.y - o.y, c = Math.sqrt(r * r + a * a);
      if (c < 0.5)
        return e.blackboard.delete("wanderTarget"), U.SUCCESS;
      const l = r / c * t * e.deltaTime, h = a / c * t * e.deltaTime;
      return i.setPosition({
        x: o.x + l,
        y: o.y + h
      }), U.RUNNING;
    });
  }
  /**
   * Flee from a position
   */
  static fleeFrom(t, e = 1.5) {
    return new ut("FleeFrom", (i) => {
      const n = i.agent, o = n.position, r = o.x - t.x, a = o.y - t.y, c = Math.sqrt(r * r + a * a);
      if (c > 10)
        return U.SUCCESS;
      const l = r / c * e * i.deltaTime, h = a / c * e * i.deltaTime;
      return n.setPosition({
        x: o.x + l,
        y: o.y + h
      }), U.RUNNING;
    });
  }
}
class Fi {
  /**
   * Check if property is above threshold
   */
  static propertyAbove(t, e) {
    return new xe(`${t} > ${e}`, (i) => (i.agent.getProperty(t) ?? 0) > e);
  }
  /**
   * Check if property is below threshold
   */
  static propertyBelow(t, e) {
    return new xe(`${t} < ${e}`, (i) => (i.agent.getProperty(t) ?? 0) < e);
  }
  /**
   * Check if property equals value
   */
  static propertyEquals(t, e) {
    return new xe(`${t} == ${e}`, (i) => i.agent.getProperty(t) === e);
  }
  /**
   * Check if has property
   */
  static hasProperty(t) {
    return new xe(`Has ${t}`, (e) => e.agent.hasProperty(t));
  }
}
class Ir {
  /**
   * Consume resource
   */
  static consumeResource(t, e) {
    return new ut(`Consume ${t}`, (i) => {
      const n = i.agent, o = n.getProperty(t) ?? 0;
      return o < e ? U.FAILURE : (n.setProperty(t, o - e), U.SUCCESS);
    });
  }
  /**
   * Gather resource
   */
  static gatherResource(t, e) {
    return new ut(`Gather ${t}`, (i) => {
      const n = i.agent, o = n.getProperty(t) ?? 0;
      return n.setProperty(t, o + e), U.SUCCESS;
    });
  }
  /**
   * Transfer resource to another agent
   */
  static transferResource(t, e, i) {
    return new ut(`Transfer ${t}`, (n) => {
      const o = n.agent, r = o.getProperty(t) ?? 0;
      return r < i ? U.FAILURE : (o.setProperty(t, r - i), U.SUCCESS);
    });
  }
}
class Li {
  /**
   * Seek nearby agents
   */
  static seekNearbyAgents(t, e = 5) {
    return new ut("SeekNearbyAgents", (i) => {
      const n = i.agent, o = t.getAgentPosition(n);
      if (!o)
        return U.FAILURE;
      const r = t.findNeighbors(o, e, {
        filterFn: (a) => a.id !== n.id
      });
      return r.items.length === 0 ? U.FAILURE : (i.blackboard.set("nearbyAgents", r.items), U.SUCCESS);
    });
  }
  /**
   * Interact with nearest agent
   */
  static interactWithNearest() {
    return new ut("InteractWithNearest", (t) => {
      const e = t.blackboard.get("nearbyAgents");
      return !e || e.length === 0 ? U.FAILURE : U.SUCCESS;
    });
  }
}
class hu {
  /**
   * Select action based on utility scores
   */
  static utilitySelect(t) {
    return new ut("UtilitySelect", (e) => {
      const i = t.map((n) => ({
        ...n,
        score: n.utility(e)
      }));
      return i.sort((n, o) => o.score - n.score), i.length > 0 && i[0].score > 0 ? i[0].behavior.execute(e) : U.FAILURE;
    });
  }
  /**
   * Energy utility function
   */
  static energyUtility(t = 1) {
    return (e) => (100 - (e.agent.getProperty("energy") ?? 0)) / 100 * t;
  }
  /**
   * Social utility function
   */
  static socialUtility(t = 1) {
    return (e) => (e.agent.getProperty("loneliness") ?? 0) / 100 * t;
  }
}
class Er {
  /**
   * Create a foraging behavior
   */
  static createForagingBehavior(t) {
    const e = new ai("Foraging");
    return e.addChild(Fi.propertyBelow("energy", 50)).addChild(Ri.wander(1)).addChild(Li.seekNearbyAgents(t, 3)).addChild(Ir.gatherResource("energy", 10)), e;
  }
  /**
   * Create a social behavior
   */
  static createSocialBehavior(t) {
    const e = new ai("Socializing");
    return e.addChild(Fi.propertyAbove("loneliness", 30)).addChild(Li.seekNearbyAgents(t, 10)).addChild(Li.interactWithNearest()), e;
  }
  /**
   * Create a flee behavior
   */
  static createFleeBehavior(t = 30) {
    const e = new tn("SafetyFirst");
    return e.addChild(
      new ai("CheckDanger").addChild(Fi.propertyAbove("danger", t)).addChild(Ri.wander(2))
      // Flee quickly
    ), e;
  }
  /**
   * Create a balanced agent behavior
   */
  static createBalancedBehavior(t) {
    const e = new tn("BalancedAgent");
    return e.addChild(this.createFleeBehavior()), e.addChild(this.createForagingBehavior(t)), e.addChild(this.createSocialBehavior(t)), e.addChild(Ri.wander(0.5)), e;
  }
}
class du extends st {
  constructor(t = {}) {
    super(), this.config = {
      agentCounts: [10, 50, 100, 500, 1e3],
      iterations: 100,
      warmupIterations: 10,
      environmentSize: { width: 1e3, height: 1e3 },
      enableNetworks: !0,
      enableBehaviors: !0,
      enableInteractions: !0,
      targetFPS: 60,
      ...t
    }, this.results = [];
  }
  /**
   * Run complete benchmark suite
   */
  async runBenchmark() {
    this.results = [];
    const t = Date.now();
    this.emit("benchmarkStarted", { config: this.config });
    for (const i of this.config.agentCounts) {
      this.emit("testStarted", { agentCount: i });
      const n = await this.benchmarkAgentCount(i);
      this.results.push(n), this.emit("testCompleted", { agentCount: i, result: n }), await this.coolDown();
    }
    const e = this.generateReport();
    return this.emit("benchmarkCompleted", {
      report: e,
      duration: Date.now() - t
    }), e;
  }
  /**
   * Benchmark specific agent count
   */
  async benchmarkAgentCount(t) {
    const { manager: e, environment: i, scheduler: n, network: o, behaviors: r } = this.setupSimulation(t);
    for (let d = 0; d < this.config.warmupIterations; d++)
      this.stepSimulation(e, i, n, o, r);
    global.gc && global.gc();
    const a = [], c = [];
    let l = 0;
    for (let d = 0; d < this.config.iterations; d++) {
      const u = Date.now();
      global.gc && d % 10 === 0 && (global.gc(), l += Date.now() - u);
      const f = performance.now();
      this.stepSimulation(e, i, n, o, r);
      const g = performance.now() - f;
      if (a.push(g), d % 10 === 0) {
        const p = process.memoryUsage();
        c.push(p.heapUsed);
      }
    }
    a.sort((d, u) => d - u);
    const h = {
      agentCount: t,
      avgStepTime: this.average(a),
      minStepTime: a[0],
      maxStepTime: a[a.length - 1],
      medianStepTime: this.median(a),
      percentile95: this.percentile(a, 0.95),
      percentile99: this.percentile(a, 0.99),
      fps: 1e3 / this.average(a),
      memoryUsed: this.average(c),
      gcTime: l / this.config.iterations
    };
    return this.cleanupSimulation(e, i, o), h;
  }
  /**
   * Setup simulation with specified agent count
   */
  setupSimulation(t) {
    const e = new Dr({ maxAgents: t * 2 }), i = new se({
      ...this.config.environmentSize,
      boundaryType: "periodic",
      enableSpatialIndex: !0,
      maxObjectsPerNode: 10,
      maxTreeDepth: 8
    }), n = new Ji(42);
    let o = null, r = null;
    this.config.enableNetworks && (o = new Zi({
      maxConnections: 10,
      enableAutoDecay: !1
      // Disable for consistent benchmarking
    })), this.config.enableBehaviors && (r = /* @__PURE__ */ new Map());
    for (let a = 0; a < t; a++) {
      const c = a % 3;
      let l;
      switch (c) {
        case 0:
          l = new yi(`agent_${a}`, {
            energy: 50 + Math.random() * 50,
            type: "basic"
          });
          break;
        case 1:
          l = new yo(`agent_${a}`, {
            energy: 50 + Math.random() * 50,
            type: "moving"
          });
          break;
        case 2:
          l = new oe(`agent_${a}`, {
            energy: 50 + Math.random() * 50,
            type: "network"
          });
          break;
        default:
          l = new yi(`agent_${a}`, { type: "basic" });
      }
      const h = {
        x: Math.random() * this.config.environmentSize.width,
        y: Math.random() * this.config.environmentSize.height
      };
      if (e.addAgent(l), i.addAgent(l, h), r && c === 1) {
        const d = new Pi();
        d.setRoot(Er.createBalancedBehavior(i)), r.set(l.id, d);
      }
    }
    return { manager: e, environment: i, scheduler: n, network: o, behaviors: r };
  }
  /**
   * Step simulation once
   */
  stepSimulation(t, e, i, n, o) {
    const r = i.schedule(t.getAllAgents());
    if (o)
      for (const a of r) {
        const c = o.get(a.id);
        c && c.execute(a, 16);
      }
    for (const a of r)
      a.step();
    this.config.enableInteractions && new kr().processInteractions(e), n && Math.random() < 0.1 && n.applyDecay(), Math.random() < 0.05 && e.optimizeQuadtree();
  }
  /**
   * Cleanup simulation
   */
  cleanupSimulation(t, e, i) {
    t.clear(), i?.clear();
  }
  /**
   * Cool down between tests
   */
  async coolDown() {
    return new Promise((t) => {
      setTimeout(() => {
        global.gc && global.gc(), t();
      }, 1e3);
    });
  }
  /**
   * Generate benchmark report
   */
  generateReport() {
    const t = this.findMaxAgentsAtFPS(60), e = this.findMaxAgentsAtFPS(30), i = this.calculateScalabilityFactor(), n = this.calculateMemoryEfficiency();
    return {
      timestamp: Date.now(),
      config: this.config,
      results: this.results,
      summary: {
        maxAgentsAt60FPS: t,
        maxAgentsAt30FPS: e,
        scalabilityFactor: i,
        memoryEfficiency: n
      }
    };
  }
  /**
   * Find maximum agents that maintain target FPS
   */
  findMaxAgentsAtFPS(t) {
    for (let e = this.results.length - 1; e >= 0; e--)
      if (this.results[e].fps >= t)
        return this.results[e].agentCount;
    return 0;
  }
  /**
   * Calculate scalability factor (sublinear is good)
   */
  calculateScalabilityFactor() {
    if (this.results.length < 2)
      return 1;
    const t = this.results[0], e = this.results[this.results.length - 1], i = e.agentCount / t.agentCount;
    return e.avgStepTime / t.avgStepTime / i;
  }
  /**
   * Calculate memory efficiency (bytes per agent)
   */
  calculateMemoryEfficiency() {
    if (this.results.length === 0)
      return 0;
    const t = this.results.map((e) => e.memoryUsed / e.agentCount);
    return this.average(t);
  }
  /**
   * Statistical helpers
   */
  average(t) {
    return t.reduce((e, i) => e + i, 0) / t.length;
  }
  median(t) {
    const e = Math.floor(t.length / 2);
    return t.length % 2 ? t[e] : (t[e - 1] + t[e]) / 2;
  }
  percentile(t, e) {
    const i = Math.ceil(t.length * e) - 1;
    return t[Math.max(0, Math.min(i, t.length - 1))];
  }
  /**
   * Get configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Get last results
   */
  getLastResults() {
    return [...this.results];
  }
}
class uu extends st {
  constructor(t, e = {}) {
    super(), this.isCollecting = !1, this.lastCollectionTime = 0, this.timeSeriesData = /* @__PURE__ */ new Map(), this.agentHistory = /* @__PURE__ */ new Map(), this.simulationHistory = [], this.customData = /* @__PURE__ */ new Map(), this.simulation = t, this.config = {
      collectInterval: 100,
      // 10 FPS data collection
      maxDataPoints: 1e4,
      enableAgentTracking: !0,
      enableNetworkMetrics: !0,
      enableSpatialMetrics: !0,
      customMetrics: [],
      ...e
    }, this.initializeDataSeries(), t && this.setupEventListeners();
  }
  initializeDataSeries() {
    [
      "totalAgents",
      "averageAutonomy",
      "averageResources",
      "totalConnections",
      "networkDensity"
    ].forEach((e) => {
      this.timeSeriesData.set(e, []);
    }), this.config.customMetrics.forEach((e) => {
      this.timeSeriesData.set(e, []);
    });
  }
  setupEventListeners() {
    this.simulation.on("step:complete", () => {
      this.shouldCollectData() && this.collectData();
    }), this.simulation.on("agent:created", (t) => {
      this.config.enableAgentTracking && this.trackAgentCreation(t);
    }), this.simulation.on("agent:destroyed", (t) => {
      this.config.enableAgentTracking && this.trackAgentDestruction(t);
    });
  }
  shouldCollectData() {
    return this.isCollecting ? Date.now() - this.lastCollectionTime >= this.config.collectInterval : !1;
  }
  collectData() {
    const t = Date.now(), e = this.simulation.getCurrentStep(), i = this.collectSimulationMetrics(t, e);
    this.simulationHistory.push(i), this.updateTimeSeries("totalAgents", i.totalAgents, t, e), this.updateTimeSeries(
      "averageAutonomy",
      i.averageAutonomy,
      t,
      e
    ), this.updateTimeSeries(
      "averageResources",
      i.averageResources,
      t,
      e
    ), this.updateTimeSeries(
      "totalConnections",
      i.totalConnections,
      t,
      e
    ), this.updateTimeSeries(
      "networkDensity",
      i.networkDensity,
      t,
      e
    ), this.config.enableAgentTracking && this.collectAgentMetrics(t), this.collectCustomMetrics(t, e), this.cleanupOldData(), this.lastCollectionTime = t, this.emit("data:collected", { timestamp: t, step: e, metrics: i });
  }
  collectSimulationMetrics(t, e) {
    const i = this.simulation.getAllAgents(), n = this.simulation.getNetworkManager(), o = i.length, r = n ? n.getConnectionCount() : 0;
    let a = 0, c = 0;
    const l = {};
    i.forEach((p) => {
      const m = p.getProperty("autonomy") || 0, y = p.getProperty("resources") || 0, b = p.getProperty("type") || "default";
      a += m, c += y, l[b] = (l[b] || 0) + 1;
    });
    const h = o > 0 ? a / o : 0, d = o > 0 ? c / o : 0, u = o * (o - 1) / 2, f = u > 0 ? r / u : 0, g = this.calculateSpatialDistribution([...i]);
    return {
      timestamp: t,
      step: e,
      totalAgents: o,
      averageAutonomy: h,
      averageResources: d,
      totalConnections: r,
      networkDensity: f,
      populationByType: l,
      spatialDistribution: g
    };
  }
  calculateSpatialDistribution(t) {
    if (t.length === 0)
      return { centerOfMass: { x: 0, y: 0 }, spread: 0 };
    let e = 0, i = 0;
    t.forEach((a) => {
      const c = a.getPosition();
      e += c.x, i += c.y;
    });
    const n = {
      x: e / t.length,
      y: i / t.length
    };
    let o = 0;
    t.forEach((a) => {
      const c = a.getPosition(), l = Math.sqrt(
        Math.pow(c.x - n.x, 2) + Math.pow(c.y - n.y, 2)
      );
      o += l;
    });
    const r = o / t.length;
    return { centerOfMass: n, spread: r };
  }
  collectAgentMetrics(t) {
    this.simulation.getAllAgents().forEach((i) => {
      const n = {
        agentId: i.id,
        agentType: i.getProperty("type") || "default",
        properties: this.extractNumericProperties(i),
        position: i.getPosition(),
        connections: this.getAgentConnectionCount(i),
        timestamp: t
      };
      this.agentHistory.has(i.id) || this.agentHistory.set(i.id, []), this.agentHistory.get(i.id).push(n);
    });
  }
  extractNumericProperties(t) {
    const e = {}, i = t.getAllProperties();
    return Object.entries(i).forEach(([n, o]) => {
      typeof o == "number" && (e[n] = o);
    }), e;
  }
  getAgentConnectionCount(t) {
    const e = this.simulation.getNetworkManager();
    return e ? e.getConnections(t.id).length : 0;
  }
  collectCustomMetrics(t, e) {
    this.config.customMetrics.forEach((i) => {
      const n = this.calculateCustomMetric(i);
      n !== null && this.updateTimeSeries(i, n, t, e);
    });
  }
  calculateCustomMetric(t) {
    return this.emit("metric:calculate", t), null;
  }
  updateTimeSeries(t, e, i, n) {
    this.timeSeriesData.has(t) || this.timeSeriesData.set(t, []), this.timeSeriesData.get(t).push({
      timestamp: i,
      step: n,
      value: e,
      metadata: {}
    });
  }
  trackAgentCreation(t) {
    this.emit("agent:tracked", {
      event: "created",
      agentId: t.id,
      timestamp: Date.now()
    });
  }
  trackAgentDestruction(t) {
    this.emit("agent:tracked", {
      event: "destroyed",
      agentId: t.id,
      timestamp: Date.now()
    });
  }
  cleanupOldData() {
    if (this.timeSeriesData.forEach((t, e) => {
      if (t.length > this.config.maxDataPoints) {
        const i = t.length - this.config.maxDataPoints;
        t.splice(0, i);
      }
    }), this.simulationHistory.length > this.config.maxDataPoints) {
      const t = this.simulationHistory.length - this.config.maxDataPoints;
      this.simulationHistory.splice(0, t);
    }
    this.agentHistory.forEach((t, e) => {
      if (t.length > this.config.maxDataPoints) {
        const i = t.length - this.config.maxDataPoints;
        t.splice(0, i);
      }
    });
  }
  // Public API methods
  startCollection(t) {
    this.isCollecting = !0, this.lastCollectionTime = Date.now(), this.emit("collection:started"), t && (this._cachedAgents = t);
  }
  stopCollection() {
    this.isCollecting = !1, this.emit("collection:stopped");
  }
  getCachedAgents() {
    return this._cachedAgents;
  }
  reset() {
    this.timeSeriesData.clear(), this.agentHistory.clear(), this.simulationHistory = [], this.customData.clear(), this.initializeDataSeries(), this.emit("data:reset");
  }
  getTimeSeries(t) {
    return this.timeSeriesData.get(t) || [];
  }
  getAgentHistory(t) {
    return this.agentHistory.get(t) || [];
  }
  getSimulationHistory() {
    return [...this.simulationHistory];
  }
  getCurrentMetrics() {
    return this.simulationHistory.length > 0 ? this.simulationHistory[this.simulationHistory.length - 1] : null;
  }
  getAvailableTimeSeries() {
    return Array.from(this.timeSeriesData.keys());
  }
  addCustomMetric(t, e) {
    this.config.customMetrics.push(t), this.timeSeriesData.set(t, []), this.on("metric:calculate", (i) => {
      if (i === t) {
        const n = e();
        this.updateTimeSeries(
          t,
          n,
          Date.now(),
          this.simulation.getCurrentStep()
        );
      }
    });
  }
  getDataSummary() {
    let t = 0;
    return this.timeSeriesData.forEach((e) => {
      t += e.length;
    }), {
      timeSeriesCount: this.timeSeriesData.size,
      totalDataPoints: t,
      trackedAgents: this.agentHistory.size,
      collectionActive: this.isCollecting,
      lastCollection: this.lastCollectionTime
    };
  }
}
class fu extends st {
  constructor(t, e = {}) {
    super(), this.analysisResults = /* @__PURE__ */ new Map(), this.lastAnalysisTime = 0, this.dataCollector = t, this.config = {
      analysisInterval: 1e3,
      // 1 second
      enableTrendAnalysis: !0,
      enableDistributionAnalysis: !0,
      enableNetworkAnalysis: !0,
      minDataPointsForAnalysis: 10,
      confidenceLevel: 0.95,
      ...e
    }, this.setupEventListeners();
  }
  setupEventListeners() {
    this.dataCollector.on("data:collected", () => {
      this.shouldPerformAnalysis() && this.performAnalysis();
    });
  }
  shouldPerformAnalysis() {
    return Date.now() - this.lastAnalysisTime >= this.config.analysisInterval;
  }
  performAnalysis() {
    const t = Date.now();
    this.dataCollector.getAvailableTimeSeries().forEach((i) => {
      const n = this.dataCollector.getTimeSeries(i);
      n.length >= this.config.minDataPointsForAnalysis && this.analyzeTimeSeries(i, n);
    }), this.analyzeSimulationMetrics(), this.config.enableNetworkAnalysis && this.analyzeNetworkMetrics(), this.lastAnalysisTime = t, this.emit("analysis:complete", { timestamp: t });
  }
  analyzeTimeSeries(t, e) {
    const i = e.map((o) => o.value), n = this.calculateBasicStatistics(i);
    if (this.storeResult(t, "mean", n.mean), this.storeResult(t, "median", n.median), this.storeResult(
      t,
      "standardDeviation",
      n.standardDeviation
    ), this.config.enableTrendAnalysis) {
      const o = this.analyzeTrend(i);
      this.storeResult(t, "trend_slope", o.slope), this.storeResult(
        t,
        "trend_correlation",
        o.correlation
      );
    }
    if (this.config.enableDistributionAnalysis) {
      const o = this.analyzeDistribution(i);
      this.storeResult(t, "skewness", o.skewness), this.storeResult(t, "kurtosis", o.kurtosis);
    }
  }
  calculateBasicStatistics(t) {
    const e = [...t].sort((g, p) => g - p), i = t.length, n = t.reduce((g, p) => g + p, 0) / i, o = i % 2 === 0 ? (e[i / 2 - 1] + e[i / 2]) / 2 : e[Math.floor(i / 2)], r = /* @__PURE__ */ new Map();
    t.forEach((g) => {
      r.set(g, (r.get(g) || 0) + 1);
    });
    const a = Math.max(...r.values()), c = Array.from(r.entries()).filter(([g, p]) => p === a).map(([g, p]) => g), l = t.reduce((g, p) => g + Math.pow(p - n, 2), 0) / i, h = Math.sqrt(l), d = Math.min(...t), u = Math.max(...t), f = u - d;
    return {
      mean: n,
      median: o,
      mode: c,
      standardDeviation: h,
      variance: l,
      min: d,
      max: u,
      range: f
    };
  }
  analyzeTrend(t) {
    if (t.length < 2)
      return {
        slope: 0,
        correlation: 0,
        direction: "stable",
        strength: "weak",
        significance: 0
      };
    const e = t.length, i = Array.from({ length: e }, (p, m) => m), n = i.reduce((p, m) => p + m, 0) / e, o = t.reduce((p, m) => p + m, 0) / e;
    let r = 0, a = 0, c = 0;
    for (let p = 0; p < e; p++) {
      const m = i[p] - n, y = t[p] - o;
      r += m * y, a += m * m, c += y * y;
    }
    const l = r / Math.sqrt(a * c), h = r / a;
    let d;
    Math.abs(h) < 1e-3 ? d = "stable" : h > 0 ? d = "increasing" : d = "decreasing";
    const u = Math.abs(l);
    let f;
    return u < 0.3 ? f = "weak" : u < 0.7 ? f = "moderate" : f = "strong", {
      slope: h,
      correlation: l,
      direction: d,
      strength: f,
      significance: u
    };
  }
  analyzeDistribution(t) {
    const e = this.calculateBasicStatistics(t), i = t.length, n = e.mean, o = e.standardDeviation, r = [...t].sort((y, b) => y - b), a = Math.floor(i * 0.25), c = Math.floor(i * 0.5), l = Math.floor(i * 0.75), h = [
      r[a],
      r[c],
      r[l]
    ], d = t.reduce((y, b) => y + Math.pow((b - n) / o, 3), 0) / i, u = t.reduce((y, b) => y + Math.pow((b - n) / o, 4), 0) / i - 3, f = h[2] - h[0], g = h[0] - 1.5 * f, p = h[2] + 1.5 * f, m = t.filter((y) => y < g || y > p);
    return {
      mean: e.mean,
      median: e.median,
      mode: e.mode,
      standardDeviation: e.standardDeviation,
      variance: e.variance,
      skewness: d,
      kurtosis: u,
      quartiles: h,
      outliers: m
    };
  }
  analyzeSimulationMetrics() {
    const t = this.dataCollector.getSimulationHistory();
    if (t.length < this.config.minDataPointsForAnalysis)
      return;
    const e = t.map((c) => c.totalAgents), i = this.calculateBasicStatistics(e);
    this.storeResult(
      "simulation",
      "population_stability",
      1 - i.standardDeviation / i.mean
    );
    const n = t.map((c) => c.networkDensity), o = this.analyzeTrend(n);
    this.storeResult("simulation", "network_growth_rate", o.slope);
    const r = t.map((c) => c.averageAutonomy), a = this.analyzeTrend(r);
    this.storeResult("simulation", "autonomy_trend", a.slope);
  }
  analyzeNetworkMetrics() {
    const t = this.dataCollector.getCurrentMetrics();
    t && (this.storeResult("network", "density", t.networkDensity), this.storeResult(
      "network",
      "total_connections",
      t.totalConnections
    ));
  }
  storeResult(t, e, i, n) {
    const o = `${t}_${e}`;
    this.analysisResults.has(o) || this.analysisResults.set(o, []);
    const r = this.analysisResults.get(o);
    r.push({
      name: o,
      value: i,
      confidence: this.config.confidenceLevel,
      metadata: {
        timestamp: Date.now(),
        category: t,
        metric: e,
        ...n
      }
    }), r.length > 100 && r.splice(0, r.length - 100), this.emit("statistic:updated", { name: o, value: i, category: t, metric: e });
  }
  // Public API methods
  getStatistic(t, e) {
    const i = `${t}_${e}`, n = this.analysisResults.get(i);
    return n && n.length > 0 ? n[n.length - 1] : null;
  }
  getStatisticHistory(t, e) {
    const i = `${t}_${e}`;
    return this.analysisResults.get(i) || [];
  }
  getAllCurrentStatistics() {
    const t = {};
    return this.analysisResults.forEach((e, i) => {
      e.length > 0 && (t[i] = e[e.length - 1]);
    }), t;
  }
  getAvailableMetrics() {
    return Array.from(this.analysisResults.keys());
  }
  generateReport() {
    const t = {}, e = {}, i = {}, n = this.getAllCurrentStatistics();
    return Object.entries(n).forEach(([r, a]) => {
      t[r] = a.value;
    }), this.dataCollector.getAvailableTimeSeries().forEach((r) => {
      const a = this.dataCollector.getTimeSeries(r);
      if (a.length >= this.config.minDataPointsForAnalysis) {
        const c = a.map((l) => l.value);
        e[r] = this.analyzeTrend(c), i[r] = this.analyzeDistribution(c);
      }
    }), {
      summary: t,
      trends: e,
      distributions: i,
      timestamp: Date.now()
    };
  }
  reset() {
    this.analysisResults.clear(), this.lastAnalysisTime = 0, this.emit("statistics:reset");
  }
  exportResults() {
    const t = {};
    return this.analysisResults.forEach((e, i) => {
      t[i] = [...e];
    }), {
      statistics: t,
      config: { ...this.config },
      exportTimestamp: Date.now()
    };
  }
}
class gu {
  constructor(t, e) {
    this.dataCollector = t, this.statisticsEngine = e;
  }
  async exportTimeSeries(t = [], e = {}) {
    const i = this.mergeExportOptions(e), n = this.prepareTimeSeriesData(t, i);
    switch (i.format) {
      case "csv":
        return this.exportToCSV(n, "timeseries", i);
      case "json":
        return this.exportToJSON(n, "timeseries", i);
      case "xlsx":
        return this.exportToXLSX(n, "timeseries", i);
      default:
        throw new Error(`Unsupported export format: ${i.format}`);
    }
  }
  async exportSimulationHistory(t = {}) {
    const e = this.mergeExportOptions(t), i = this.dataCollector.getSimulationHistory(), n = this.prepareSimulationHistoryData(i, e);
    switch (e.format) {
      case "csv":
        return this.exportToCSV(n, "simulation_history", e);
      case "json":
        return this.exportToJSON(n, "simulation_history", e);
      case "xlsx":
        return this.exportToXLSX(n, "simulation_history", e);
      default:
        throw new Error(`Unsupported export format: ${e.format}`);
    }
  }
  async exportAgentHistory(t = [], e = {}) {
    const i = this.mergeExportOptions(e), n = this.prepareAgentHistoryData(t, i);
    switch (i.format) {
      case "csv":
        return this.exportToCSV(n, "agent_history", i);
      case "json":
        return this.exportToJSON(n, "agent_history", i);
      case "xlsx":
        return this.exportToXLSX(n, "agent_history", i);
      default:
        throw new Error(`Unsupported export format: ${i.format}`);
    }
  }
  async exportStatistics(t = {}) {
    if (!this.statisticsEngine)
      throw new Error("StatisticsEngine not provided to DataExporter");
    const e = this.mergeExportOptions(t), i = this.statisticsEngine.generateReport(), n = this.prepareStatisticsData(i, e);
    switch (e.format) {
      case "csv":
        return this.exportToCSV(n, "statistics", e);
      case "json":
        return this.exportToJSON(n, "statistics", e);
      case "xlsx":
        return this.exportToXLSX(n, "statistics", e);
      default:
        throw new Error(`Unsupported export format: ${e.format}`);
    }
  }
  async exportComplete(t = {}) {
    const e = this.mergeExportOptions({ ...t, format: "json" }), i = {
      metadata: {
        exportTimestamp: (/* @__PURE__ */ new Date()).toISOString(),
        dataCollectorSummary: this.dataCollector.getDataSummary(),
        exportOptions: e
      },
      timeSeries: this.prepareTimeSeriesData([], e),
      simulationHistory: this.dataCollector.getSimulationHistory(),
      agentHistory: this.prepareAgentHistoryData([], e),
      statistics: this.statisticsEngine ? this.statisticsEngine.generateReport() : null
    };
    return this.exportToJSON(i, "complete_export", e);
  }
  mergeExportOptions(t) {
    return {
      format: "csv",
      includeTimestamps: !0,
      includeMetadata: !0,
      dateFormat: "iso",
      precision: 4,
      compression: !1,
      ...t
    };
  }
  prepareTimeSeriesData(t, e) {
    const i = t.length > 0 ? t : this.dataCollector.getAvailableTimeSeries(), n = {};
    return i.forEach((o) => {
      const r = this.dataCollector.getTimeSeries(o);
      n[o] = r.map((a) => ({
        timestamp: this.formatTimestamp(a.timestamp, e),
        step: a.step,
        value: this.formatNumber(a.value, e.precision),
        ...e.includeMetadata && a.metadata ? { metadata: a.metadata } : {}
      }));
    }), n;
  }
  prepareSimulationHistoryData(t, e) {
    return t.map((i) => ({
      timestamp: this.formatTimestamp(i.timestamp, e),
      step: i.step,
      totalAgents: i.totalAgents,
      averageAutonomy: this.formatNumber(
        i.averageAutonomy,
        e.precision
      ),
      averageResources: this.formatNumber(
        i.averageResources,
        e.precision
      ),
      totalConnections: i.totalConnections,
      networkDensity: this.formatNumber(
        i.networkDensity,
        e.precision
      ),
      populationByType: i.populationByType,
      spatialDistribution: {
        centerOfMass: {
          x: this.formatNumber(
            i.spatialDistribution.centerOfMass.x,
            e.precision
          ),
          y: this.formatNumber(
            i.spatialDistribution.centerOfMass.y,
            e.precision
          )
        },
        spread: this.formatNumber(
          i.spatialDistribution.spread,
          e.precision
        )
      }
    }));
  }
  prepareAgentHistoryData(t, e) {
    const i = [];
    return (t.length > 0 ? t : Array.from(this.dataCollector.agentHistory.keys())).forEach((o) => {
      this.dataCollector.getAgentHistory(o).forEach((a) => {
        i.push({
          agentId: a.agentId,
          agentType: a.agentType,
          timestamp: this.formatTimestamp(a.timestamp, e),
          position: {
            x: this.formatNumber(a.position.x, e.precision),
            y: this.formatNumber(a.position.y, e.precision)
          },
          connections: a.connections,
          properties: Object.fromEntries(
            Object.entries(a.properties).map(([c, l]) => [
              c,
              this.formatNumber(l, e.precision)
            ])
          )
        });
      });
    }), i;
  }
  prepareStatisticsData(t, e) {
    return {
      timestamp: this.formatTimestamp(t.timestamp, e),
      summary: Object.fromEntries(
        Object.entries(t.summary).map(([i, n]) => [
          i,
          this.formatNumber(n, e.precision)
        ])
      ),
      trends: Object.fromEntries(
        Object.entries(t.trends).map(
          ([i, n]) => [
            i,
            {
              ...n,
              slope: this.formatNumber(n.slope, e.precision),
              correlation: this.formatNumber(
                n.correlation,
                e.precision
              ),
              significance: this.formatNumber(
                n.significance,
                e.precision
              )
            }
          ]
        )
      ),
      distributions: Object.fromEntries(
        Object.entries(t.distributions).map(
          ([i, n]) => [
            i,
            {
              ...n,
              mean: this.formatNumber(n.mean, e.precision),
              median: this.formatNumber(n.median, e.precision),
              standardDeviation: this.formatNumber(
                n.standardDeviation,
                e.precision
              ),
              variance: this.formatNumber(n.variance, e.precision),
              skewness: this.formatNumber(n.skewness, e.precision),
              kurtosis: this.formatNumber(n.kurtosis, e.precision)
            }
          ]
        )
      )
    };
  }
  formatTimestamp(t, e) {
    if (!e.includeTimestamps)
      return t;
    switch (e.dateFormat) {
      case "unix":
        return t;
      case "iso":
        return new Date(t).toISOString();
      case "readable":
        return new Date(t).toLocaleString();
      default:
        return t;
    }
  }
  formatNumber(t, e) {
    return Number(t.toFixed(e));
  }
  async exportToCSV(t, e, i) {
    let n = "";
    if (Array.isArray(t)) {
      if (t.length > 0) {
        const c = Object.keys(t[0]);
        n = c.join(",") + `
`, t.forEach((l) => {
          const h = c.map((d) => {
            const u = l[d];
            return typeof u == "object" && u !== null ? `"${JSON.stringify(u).replace(/"/g, '""')}"` : `"${String(u).replace(/"/g, '""')}"`;
          });
          n += h.join(",") + `
`;
        });
      }
    } else if (typeof t == "object") {
      const c = [];
      if (Object.entries(t).forEach(
        ([l, h]) => {
          Array.isArray(h) && h.forEach((d) => {
            c.push({
              series: l,
              ...d
            });
          });
        }
      ), c.length > 0) {
        const l = Object.keys(c[0]);
        n = l.join(",") + `
`, c.forEach((h) => {
          const d = l.map((u) => {
            const f = h[u];
            return typeof f == "object" && f !== null ? `"${JSON.stringify(f).replace(/"/g, '""')}"` : `"${String(f).replace(/"/g, '""')}"`;
          });
          n += d.join(",") + `
`;
        });
      }
    }
    const o = `${e}_${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`, a = new TextEncoder().encode(n);
    return {
      data: n,
      filename: o,
      mimeType: "text/csv",
      size: a.length
    };
  }
  async exportToJSON(t, e, i) {
    const n = JSON.stringify(t, null, 2), o = `${e}_${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`, a = new TextEncoder().encode(n);
    return {
      data: n,
      filename: o,
      mimeType: "application/json",
      size: a.length
    };
  }
  async exportToXLSX(t, e, i) {
    throw new Error("XLSX export not implemented yet. Use CSV or JSON format.");
  }
  // Utility methods for browser downloads
  downloadExport(t) {
    const e = new Blob([t.data], { type: t.mimeType }), i = URL.createObjectURL(e), n = document.createElement("a");
    n.href = i, n.download = t.filename, document.body.appendChild(n), n.click(), document.body.removeChild(n), URL.revokeObjectURL(i);
  }
  async saveToFile(t, e) {
    if (typeof window < "u")
      this.downloadExport(t);
    else
      throw new Error("File saving in Node.js environment not implemented yet");
  }
  // Batch export utilities
  async exportAllFormats(t, e = {}) {
    const i = ["csv", "json"], n = [];
    for (const o of i) {
      const r = { ...e, format: o };
      let a;
      switch (t) {
        case "timeSeries":
          a = await this.exportTimeSeries([], r);
          break;
        case "simulationHistory":
          a = await this.exportSimulationHistory(r);
          break;
        case "agentHistory":
          a = await this.exportAgentHistory([], r);
          break;
        case "statistics":
          a = await this.exportStatistics(r);
          break;
        case "complete":
          a = await this.exportComplete(r);
          break;
        default:
          throw new Error(`Unknown data type: ${t}`);
      }
      n.push(a);
    }
    return n;
  }
  getExportSummary() {
    return {
      availableTimeSeries: this.dataCollector.getAvailableTimeSeries(),
      simulationHistoryLength: this.dataCollector.getSimulationHistory().length,
      trackedAgents: this.dataCollector.getDataSummary().trackedAgents,
      hasStatistics: this.statisticsEngine !== void 0,
      supportedFormats: ["csv", "json"]
    };
  }
}
class pu {
  constructor(t, e) {
    this.dataCollector = t, this.visualizer = e;
  }
  /**
   * Export time series data to CSV format
   */
  exportTimeSeriesCSV(t, e = {}) {
    try {
      const {
        includeHeaders: i = !0,
        dateFormat: n = "timestamp",
        precision: o = 6,
        filterStartTime: r,
        filterEndTime: a,
        customSeparator: c = ","
      } = e, l = [];
      t.forEach((f) => {
        this.dataCollector.getTimeSeries(f).forEach((p) => {
          r && p.timestamp < r || a && p.timestamp > a || l.push({
            timestamp: p.timestamp,
            step: p.step,
            series: f,
            value: p.value
          });
        });
      }), l.sort((f, g) => f.timestamp - g.timestamp);
      const h = [];
      i && h.push(["Timestamp", "Step", "Series", "Value"].join(c)), l.forEach((f) => {
        const g = this.formatTimestamp(f.timestamp, n), p = Number(f.value.toFixed(o));
        h.push([g, f.step, f.series, p].join(c));
      });
      const d = h.join(`
`), u = this.generateFilename("timeseries", "csv");
      return {
        success: !0,
        data: d,
        filename: u,
        size: d.length
      };
    } catch (i) {
      return {
        success: !1,
        error: i instanceof Error ? i.message : "Unknown export error"
      };
    }
  }
  /**
   * Export simulation metrics to CSV format
   */
  exportSimulationMetricsCSV(t = {}) {
    try {
      const {
        includeHeaders: e = !0,
        dateFormat: i = "timestamp",
        precision: n = 6,
        customSeparator: o = ","
      } = t, r = this.dataCollector.getSimulationHistory();
      if (r.length === 0)
        return {
          success: !1,
          error: "No simulation metrics data available"
        };
      const a = [];
      if (e) {
        const h = [
          "Timestamp",
          "Step",
          "Total_Agents",
          "Average_Autonomy",
          "Average_Resources",
          "Total_Connections",
          "Network_Density",
          "Center_X",
          "Center_Y",
          "Spatial_Spread"
        ];
        a.push(h.join(o));
      }
      r.forEach((h) => {
        const u = [
          this.formatTimestamp(h.timestamp, i),
          h.step,
          h.totalAgents,
          Number(h.averageAutonomy.toFixed(n)),
          Number(h.averageResources.toFixed(n)),
          h.totalConnections,
          Number(h.networkDensity.toFixed(n)),
          Number(h.spatialDistribution.centerOfMass.x.toFixed(n)),
          Number(h.spatialDistribution.centerOfMass.y.toFixed(n)),
          Number(h.spatialDistribution.spread.toFixed(n))
        ];
        a.push(u.join(o));
      });
      const c = a.join(`
`), l = this.generateFilename("simulation-metrics", "csv");
      return {
        success: !0,
        data: c,
        filename: l,
        size: c.length
      };
    } catch (e) {
      return {
        success: !1,
        error: e instanceof Error ? e.message : "Unknown export error"
      };
    }
  }
  /**
   * Export agent trajectory data to CSV format
   */
  exportAgentTrajectoriesCSV(t, e = {}) {
    try {
      const {
        includeHeaders: i = !0,
        dateFormat: n = "timestamp",
        precision: o = 6,
        customSeparator: r = ","
      } = e, a = [];
      if ((t || Array.from(
        this.dataCollector.getDataSummary().trackedAgents > 0 ? [...Array(this.dataCollector.getDataSummary().trackedAgents)].map((u, f) => `agent_${f}`) : []
      )).forEach((u) => {
        this.dataCollector.getAgentHistory(u).forEach((g) => {
          a.push({
            agentId: g.agentId,
            timestamp: g.timestamp,
            agentType: g.agentType,
            x: g.position.x,
            y: g.position.y,
            properties: g.properties
          });
        });
      }), a.sort((u, f) => u.timestamp - f.timestamp), a.length === 0)
        return {
          success: !1,
          error: "No agent trajectory data available"
        };
      const l = [];
      if (i) {
        const u = ["Agent_ID", "Timestamp", "Agent_Type", "X", "Y"];
        if (a.length > 0 && a[0]) {
          const f = Object.keys(a[0].properties);
          u.push(...f);
        }
        l.push(u.join(r));
      }
      a.forEach((u) => {
        const f = this.formatTimestamp(u.timestamp, n), g = [
          u.agentId,
          f,
          u.agentType,
          Number(u.x.toFixed(o)),
          Number(u.y.toFixed(o))
        ];
        Object.values(u.properties).forEach((p) => {
          g.push(Number(p.toFixed(o)));
        }), l.push(g.join(r));
      });
      const h = l.join(`
`), d = this.generateFilename("agent-trajectories", "csv");
      return {
        success: !0,
        data: h,
        filename: d,
        size: h.length
      };
    } catch (i) {
      return {
        success: !1,
        error: i instanceof Error ? i.message : "Unknown export error"
      };
    }
  }
  /**
   * Export data to JSON format
   */
  exportToJSON(t, e = {}) {
    try {
      const { includeMetadata: i = !0, filterStartTime: n, filterEndTime: o } = e;
      let r = {};
      switch (t) {
        case "timeseries":
          r = this.collectTimeSeriesData(n, o);
          break;
        case "simulation":
          r = this.collectSimulationData(n, o);
          break;
        case "agents":
          r = this.collectAgentData(n, o);
          break;
        case "all":
          r = {
            timeseries: this.collectTimeSeriesData(n, o),
            simulation: this.collectSimulationData(n, o),
            agents: this.collectAgentData(n, o)
          };
          break;
      }
      i && (r.metadata = {
        exportTime: (/* @__PURE__ */ new Date()).toISOString(),
        dataType: t,
        summary: this.dataCollector.getDataSummary(),
        filterStartTime: n,
        filterEndTime: o
      });
      const a = JSON.stringify(r, null, 2), c = this.generateFilename(`${t}-data`, "json");
      return {
        success: !0,
        data: a,
        filename: c,
        size: a.length
      };
    } catch (i) {
      return {
        success: !1,
        error: i instanceof Error ? i.message : "Unknown export error"
      };
    }
  }
  /**
   * Export data in Excel-compatible format (tab-separated values)
   */
  exportToExcel(t, e, i = {}) {
    const n = { ...i, customSeparator: "	" };
    switch (t) {
      case "timeseries":
        const o = this.exportTimeSeriesCSV(
          e || this.dataCollector.getAvailableTimeSeries(),
          n
        );
        return o.success && o.filename && (o.filename = o.filename.replace(".csv", ".tsv")), o;
      case "simulation":
        const r = this.exportSimulationMetricsCSV(n);
        return r.success && r.filename && (r.filename = r.filename.replace(".csv", ".tsv")), r;
      case "agents":
        const a = this.exportAgentTrajectoriesCSV(void 0, n);
        return a.success && a.filename && (a.filename = a.filename.replace(".csv", ".tsv")), a;
      default:
        return {
          success: !1,
          error: "Invalid data type for Excel export"
        };
    }
  }
  /**
   * Export visualization screenshot
   */
  exportScreenshot(t = {}) {
    try {
      if (!this.visualizer)
        return {
          success: !1,
          error: "No visualizer available for screenshot export"
        };
      const {} = t;
      return {
        success: !1,
        error: "Canvas export not yet implemented - requires p5 instance access"
      };
    } catch (e) {
      return {
        success: !1,
        error: e instanceof Error ? e.message : "Screenshot export failed"
      };
    }
  }
  /**
   * Save export result to file (browser download)
   */
  saveToFile(t) {
    if (!t.success || !t.data || !t.filename) {
      console.error("Cannot save invalid export result");
      return;
    }
    try {
      let e;
      if (t.data.startsWith("data:image/")) {
        const o = t.data.split(",")[1];
        if (!o)
          throw new Error("Invalid image data URL format");
        const r = atob(o), a = new Array(r.length);
        for (let h = 0; h < r.length; h++)
          a[h] = r.charCodeAt(h);
        const c = new Uint8Array(a), l = t.data.substring(5, t.data.indexOf(";"));
        e = new Blob([c], { type: l });
      } else {
        const o = t.filename.endsWith(".json") ? "application/json" : "text/plain";
        e = new Blob([t.data], { type: o });
      }
      const i = URL.createObjectURL(e), n = document.createElement("a");
      n.href = i, n.download = t.filename, document.body.appendChild(n), n.click(), document.body.removeChild(n), URL.revokeObjectURL(i);
    } catch (e) {
      console.error("Failed to save file:", e);
    }
  }
  // Private helper methods
  formatTimestamp(t, e) {
    switch (e) {
      case "iso":
        return new Date(t).toISOString();
      case "locale":
        return new Date(t).toLocaleString();
      case "timestamp":
      default:
        return t.toString();
    }
  }
  generateFilename(t, e) {
    const i = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    return `${t}_${i}.${e}`;
  }
  collectTimeSeriesData(t, e) {
    const i = {};
    return this.dataCollector.getAvailableTimeSeries().forEach((n) => {
      let o = this.dataCollector.getTimeSeries(n);
      (t || e) && (o = o.filter((r) => !(t && r.timestamp < t || e && r.timestamp > e))), i[n] = o;
    }), i;
  }
  collectSimulationData(t, e) {
    let i = this.dataCollector.getSimulationHistory();
    return (t || e) && (i = i.filter((n) => !(t && n.timestamp < t || e && n.timestamp > e))), i;
  }
  collectAgentData(t, e) {
    const i = {};
    return i.summary = this.dataCollector.getDataSummary(), i;
  }
}
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */
function We(s) {
  return s + 0.5 | 0;
}
const Tt = (s, t, e) => Math.max(Math.min(s, e), t);
function we(s) {
  return Tt(We(s * 2.55), 0, 255);
}
function Ot(s) {
  return Tt(We(s * 255), 0, 255);
}
function _t(s) {
  return Tt(We(s / 2.55) / 100, 0, 1);
}
function Wn(s) {
  return Tt(We(s * 100), 0, 100);
}
const ht = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, A: 10, B: 11, C: 12, D: 13, E: 14, F: 15, a: 10, b: 11, c: 12, d: 13, e: 14, f: 15 }, en = [..."0123456789ABCDEF"], Or = (s) => en[s & 15], Rr = (s) => en[(s & 240) >> 4] + en[s & 15], Xe = (s) => (s & 240) >> 4 === (s & 15), Fr = (s) => Xe(s.r) && Xe(s.g) && Xe(s.b) && Xe(s.a);
function Lr(s) {
  var t = s.length, e;
  return s[0] === "#" && (t === 4 || t === 5 ? e = {
    r: 255 & ht[s[1]] * 17,
    g: 255 & ht[s[2]] * 17,
    b: 255 & ht[s[3]] * 17,
    a: t === 5 ? ht[s[4]] * 17 : 255
  } : (t === 7 || t === 9) && (e = {
    r: ht[s[1]] << 4 | ht[s[2]],
    g: ht[s[3]] << 4 | ht[s[4]],
    b: ht[s[5]] << 4 | ht[s[6]],
    a: t === 9 ? ht[s[7]] << 4 | ht[s[8]] : 255
  })), e;
}
const zr = (s, t) => s < 255 ? t(s) : "";
function Nr(s) {
  var t = Fr(s) ? Or : Rr;
  return s ? "#" + t(s.r) + t(s.g) + t(s.b) + zr(s.a, t) : void 0;
}
const Br = /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function vo(s, t, e) {
  const i = t * Math.min(e, 1 - e), n = (o, r = (o + s / 30) % 12) => e - i * Math.max(Math.min(r - 3, 9 - r, 1), -1);
  return [n(0), n(8), n(4)];
}
function Vr(s, t, e) {
  const i = (n, o = (n + s / 60) % 6) => e - e * t * Math.max(Math.min(o, 4 - o, 1), 0);
  return [i(5), i(3), i(1)];
}
function Wr(s, t, e) {
  const i = vo(s, 1, 0.5);
  let n;
  for (t + e > 1 && (n = 1 / (t + e), t *= n, e *= n), n = 0; n < 3; n++)
    i[n] *= 1 - t - e, i[n] += t;
  return i;
}
function Hr(s, t, e, i, n) {
  return s === n ? (t - e) / i + (t < e ? 6 : 0) : t === n ? (e - s) / i + 2 : (s - t) / i + 4;
}
function vn(s) {
  const e = s.r / 255, i = s.g / 255, n = s.b / 255, o = Math.max(e, i, n), r = Math.min(e, i, n), a = (o + r) / 2;
  let c, l, h;
  return o !== r && (h = o - r, l = a > 0.5 ? h / (2 - o - r) : h / (o + r), c = Hr(e, i, n, h, o), c = c * 60 + 0.5), [c | 0, l || 0, a];
}
function Mn(s, t, e, i) {
  return (Array.isArray(t) ? s(t[0], t[1], t[2]) : s(t, e, i)).map(Ot);
}
function Sn(s, t, e) {
  return Mn(vo, s, t, e);
}
function $r(s, t, e) {
  return Mn(Wr, s, t, e);
}
function jr(s, t, e) {
  return Mn(Vr, s, t, e);
}
function Mo(s) {
  return (s % 360 + 360) % 360;
}
function Yr(s) {
  const t = Br.exec(s);
  let e = 255, i;
  if (!t)
    return;
  t[5] !== i && (e = t[6] ? we(+t[5]) : Ot(+t[5]));
  const n = Mo(+t[2]), o = +t[3] / 100, r = +t[4] / 100;
  return t[1] === "hwb" ? i = $r(n, o, r) : t[1] === "hsv" ? i = jr(n, o, r) : i = Sn(n, o, r), {
    r: i[0],
    g: i[1],
    b: i[2],
    a: e
  };
}
function Xr(s, t) {
  var e = vn(s);
  e[0] = Mo(e[0] + t), e = Sn(e), s.r = e[0], s.g = e[1], s.b = e[2];
}
function Ur(s) {
  if (!s)
    return;
  const t = vn(s), e = t[0], i = Wn(t[1]), n = Wn(t[2]);
  return s.a < 255 ? `hsla(${e}, ${i}%, ${n}%, ${_t(s.a)})` : `hsl(${e}, ${i}%, ${n}%)`;
}
const Hn = {
  x: "dark",
  Z: "light",
  Y: "re",
  X: "blu",
  W: "gr",
  V: "medium",
  U: "slate",
  A: "ee",
  T: "ol",
  S: "or",
  B: "ra",
  C: "lateg",
  D: "ights",
  R: "in",
  Q: "turquois",
  E: "hi",
  P: "ro",
  O: "al",
  N: "le",
  M: "de",
  L: "yello",
  F: "en",
  K: "ch",
  G: "arks",
  H: "ea",
  I: "ightg",
  J: "wh"
}, $n = {
  OiceXe: "f0f8ff",
  antiquewEte: "faebd7",
  aqua: "ffff",
  aquamarRe: "7fffd4",
  azuY: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "0",
  blanKedOmond: "ffebcd",
  Xe: "ff",
  XeviTet: "8a2be2",
  bPwn: "a52a2a",
  burlywood: "deb887",
  caMtXe: "5f9ea0",
  KartYuse: "7fff00",
  KocTate: "d2691e",
  cSO: "ff7f50",
  cSnflowerXe: "6495ed",
  cSnsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "ffff",
  xXe: "8b",
  xcyan: "8b8b",
  xgTMnPd: "b8860b",
  xWay: "a9a9a9",
  xgYF: "6400",
  xgYy: "a9a9a9",
  xkhaki: "bdb76b",
  xmagFta: "8b008b",
  xTivegYF: "556b2f",
  xSange: "ff8c00",
  xScEd: "9932cc",
  xYd: "8b0000",
  xsOmon: "e9967a",
  xsHgYF: "8fbc8f",
  xUXe: "483d8b",
  xUWay: "2f4f4f",
  xUgYy: "2f4f4f",
  xQe: "ced1",
  xviTet: "9400d3",
  dAppRk: "ff1493",
  dApskyXe: "bfff",
  dimWay: "696969",
  dimgYy: "696969",
  dodgerXe: "1e90ff",
  fiYbrick: "b22222",
  flSOwEte: "fffaf0",
  foYstWAn: "228b22",
  fuKsia: "ff00ff",
  gaRsbSo: "dcdcdc",
  ghostwEte: "f8f8ff",
  gTd: "ffd700",
  gTMnPd: "daa520",
  Way: "808080",
  gYF: "8000",
  gYFLw: "adff2f",
  gYy: "808080",
  honeyMw: "f0fff0",
  hotpRk: "ff69b4",
  RdianYd: "cd5c5c",
  Rdigo: "4b0082",
  ivSy: "fffff0",
  khaki: "f0e68c",
  lavFMr: "e6e6fa",
  lavFMrXsh: "fff0f5",
  lawngYF: "7cfc00",
  NmoncEffon: "fffacd",
  ZXe: "add8e6",
  ZcSO: "f08080",
  Zcyan: "e0ffff",
  ZgTMnPdLw: "fafad2",
  ZWay: "d3d3d3",
  ZgYF: "90ee90",
  ZgYy: "d3d3d3",
  ZpRk: "ffb6c1",
  ZsOmon: "ffa07a",
  ZsHgYF: "20b2aa",
  ZskyXe: "87cefa",
  ZUWay: "778899",
  ZUgYy: "778899",
  ZstAlXe: "b0c4de",
  ZLw: "ffffe0",
  lime: "ff00",
  limegYF: "32cd32",
  lRF: "faf0e6",
  magFta: "ff00ff",
  maPon: "800000",
  VaquamarRe: "66cdaa",
  VXe: "cd",
  VScEd: "ba55d3",
  VpurpN: "9370db",
  VsHgYF: "3cb371",
  VUXe: "7b68ee",
  VsprRggYF: "fa9a",
  VQe: "48d1cc",
  VviTetYd: "c71585",
  midnightXe: "191970",
  mRtcYam: "f5fffa",
  mistyPse: "ffe4e1",
  moccasR: "ffe4b5",
  navajowEte: "ffdead",
  navy: "80",
  Tdlace: "fdf5e6",
  Tive: "808000",
  TivedBb: "6b8e23",
  Sange: "ffa500",
  SangeYd: "ff4500",
  ScEd: "da70d6",
  pOegTMnPd: "eee8aa",
  pOegYF: "98fb98",
  pOeQe: "afeeee",
  pOeviTetYd: "db7093",
  papayawEp: "ffefd5",
  pHKpuff: "ffdab9",
  peru: "cd853f",
  pRk: "ffc0cb",
  plum: "dda0dd",
  powMrXe: "b0e0e6",
  purpN: "800080",
  YbeccapurpN: "663399",
  Yd: "ff0000",
  Psybrown: "bc8f8f",
  PyOXe: "4169e1",
  saddNbPwn: "8b4513",
  sOmon: "fa8072",
  sandybPwn: "f4a460",
  sHgYF: "2e8b57",
  sHshell: "fff5ee",
  siFna: "a0522d",
  silver: "c0c0c0",
  skyXe: "87ceeb",
  UXe: "6a5acd",
  UWay: "708090",
  UgYy: "708090",
  snow: "fffafa",
  sprRggYF: "ff7f",
  stAlXe: "4682b4",
  tan: "d2b48c",
  teO: "8080",
  tEstN: "d8bfd8",
  tomato: "ff6347",
  Qe: "40e0d0",
  viTet: "ee82ee",
  JHt: "f5deb3",
  wEte: "ffffff",
  wEtesmoke: "f5f5f5",
  Lw: "ffff00",
  LwgYF: "9acd32"
};
function qr() {
  const s = {}, t = Object.keys($n), e = Object.keys(Hn);
  let i, n, o, r, a;
  for (i = 0; i < t.length; i++) {
    for (r = a = t[i], n = 0; n < e.length; n++)
      o = e[n], a = a.replace(o, Hn[o]);
    o = parseInt($n[r], 16), s[a] = [o >> 16 & 255, o >> 8 & 255, o & 255];
  }
  return s;
}
let Ue;
function Gr(s) {
  Ue || (Ue = qr(), Ue.transparent = [0, 0, 0, 0]);
  const t = Ue[s.toLowerCase()];
  return t && {
    r: t[0],
    g: t[1],
    b: t[2],
    a: t.length === 4 ? t[3] : 255
  };
}
const Kr = /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function Qr(s) {
  const t = Kr.exec(s);
  let e = 255, i, n, o;
  if (t) {
    if (t[7] !== i) {
      const r = +t[7];
      e = t[8] ? we(r) : Tt(r * 255, 0, 255);
    }
    return i = +t[1], n = +t[3], o = +t[5], i = 255 & (t[2] ? we(i) : Tt(i, 0, 255)), n = 255 & (t[4] ? we(n) : Tt(n, 0, 255)), o = 255 & (t[6] ? we(o) : Tt(o, 0, 255)), {
      r: i,
      g: n,
      b: o,
      a: e
    };
  }
}
function Jr(s) {
  return s && (s.a < 255 ? `rgba(${s.r}, ${s.g}, ${s.b}, ${_t(s.a)})` : `rgb(${s.r}, ${s.g}, ${s.b})`);
}
const zi = (s) => s <= 31308e-7 ? s * 12.92 : Math.pow(s, 1 / 2.4) * 1.055 - 0.055, te = (s) => s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
function Zr(s, t, e) {
  const i = te(_t(s.r)), n = te(_t(s.g)), o = te(_t(s.b));
  return {
    r: Ot(zi(i + e * (te(_t(t.r)) - i))),
    g: Ot(zi(n + e * (te(_t(t.g)) - n))),
    b: Ot(zi(o + e * (te(_t(t.b)) - o))),
    a: s.a + e * (t.a - s.a)
  };
}
function qe(s, t, e) {
  if (s) {
    let i = vn(s);
    i[t] = Math.max(0, Math.min(i[t] + i[t] * e, t === 0 ? 360 : 1)), i = Sn(i), s.r = i[0], s.g = i[1], s.b = i[2];
  }
}
function So(s, t) {
  return s && Object.assign(t || {}, s);
}
function jn(s) {
  var t = { r: 0, g: 0, b: 0, a: 255 };
  return Array.isArray(s) ? s.length >= 3 && (t = { r: s[0], g: s[1], b: s[2], a: 255 }, s.length > 3 && (t.a = Ot(s[3]))) : (t = So(s, { r: 0, g: 0, b: 0, a: 1 }), t.a = Ot(t.a)), t;
}
function ta(s) {
  return s.charAt(0) === "r" ? Qr(s) : Yr(s);
}
class Oe {
  constructor(t) {
    if (t instanceof Oe)
      return t;
    const e = typeof t;
    let i;
    e === "object" ? i = jn(t) : e === "string" && (i = Lr(t) || Gr(t) || ta(t)), this._rgb = i, this._valid = !!i;
  }
  get valid() {
    return this._valid;
  }
  get rgb() {
    var t = So(this._rgb);
    return t && (t.a = _t(t.a)), t;
  }
  set rgb(t) {
    this._rgb = jn(t);
  }
  rgbString() {
    return this._valid ? Jr(this._rgb) : void 0;
  }
  hexString() {
    return this._valid ? Nr(this._rgb) : void 0;
  }
  hslString() {
    return this._valid ? Ur(this._rgb) : void 0;
  }
  mix(t, e) {
    if (t) {
      const i = this.rgb, n = t.rgb;
      let o;
      const r = e === o ? 0.5 : e, a = 2 * r - 1, c = i.a - n.a, l = ((a * c === -1 ? a : (a + c) / (1 + a * c)) + 1) / 2;
      o = 1 - l, i.r = 255 & l * i.r + o * n.r + 0.5, i.g = 255 & l * i.g + o * n.g + 0.5, i.b = 255 & l * i.b + o * n.b + 0.5, i.a = r * i.a + (1 - r) * n.a, this.rgb = i;
    }
    return this;
  }
  interpolate(t, e) {
    return t && (this._rgb = Zr(this._rgb, t._rgb, e)), this;
  }
  clone() {
    return new Oe(this.rgb);
  }
  alpha(t) {
    return this._rgb.a = Ot(t), this;
  }
  clearer(t) {
    const e = this._rgb;
    return e.a *= 1 - t, this;
  }
  greyscale() {
    const t = this._rgb, e = We(t.r * 0.3 + t.g * 0.59 + t.b * 0.11);
    return t.r = t.g = t.b = e, this;
  }
  opaquer(t) {
    const e = this._rgb;
    return e.a *= 1 + t, this;
  }
  negate() {
    const t = this._rgb;
    return t.r = 255 - t.r, t.g = 255 - t.g, t.b = 255 - t.b, this;
  }
  lighten(t) {
    return qe(this._rgb, 2, t), this;
  }
  darken(t) {
    return qe(this._rgb, 2, -t), this;
  }
  saturate(t) {
    return qe(this._rgb, 1, t), this;
  }
  desaturate(t) {
    return qe(this._rgb, 1, -t), this;
  }
  rotate(t) {
    return Xr(this._rgb, t), this;
  }
}
/*!
 * Chart.js v4.5.0
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */
function vt() {
}
const ea = (() => {
  let s = 0;
  return () => s++;
})();
function D(s) {
  return s == null;
}
function V(s) {
  if (Array.isArray && Array.isArray(s))
    return !0;
  const t = Object.prototype.toString.call(s);
  return t.slice(0, 7) === "[object" && t.slice(-6) === "Array]";
}
function I(s) {
  return s !== null && Object.prototype.toString.call(s) === "[object Object]";
}
function Y(s) {
  return (typeof s == "number" || s instanceof Number) && isFinite(+s);
}
function lt(s, t) {
  return Y(s) ? s : t;
}
function P(s, t) {
  return typeof s > "u" ? t : s;
}
const ia = (s, t) => typeof s == "string" && s.endsWith("%") ? parseFloat(s) / 100 : +s / t, _o = (s, t) => typeof s == "string" && s.endsWith("%") ? parseFloat(s) / 100 * t : +s;
function B(s, t, e) {
  if (s && typeof s.call == "function")
    return s.apply(e, t);
}
function z(s, t, e, i) {
  let n, o, r;
  if (V(s))
    if (o = s.length, i)
      for (n = o - 1; n >= 0; n--)
        t.call(e, s[n], n);
    else
      for (n = 0; n < o; n++)
        t.call(e, s[n], n);
  else if (I(s))
    for (r = Object.keys(s), o = r.length, n = 0; n < o; n++)
      t.call(e, s[r[n]], r[n]);
}
function bi(s, t) {
  let e, i, n, o;
  if (!s || !t || s.length !== t.length)
    return !1;
  for (e = 0, i = s.length; e < i; ++e)
    if (n = s[e], o = t[e], n.datasetIndex !== o.datasetIndex || n.index !== o.index)
      return !1;
  return !0;
}
function xi(s) {
  if (V(s))
    return s.map(xi);
  if (I(s)) {
    const t = /* @__PURE__ */ Object.create(null), e = Object.keys(s), i = e.length;
    let n = 0;
    for (; n < i; ++n)
      t[e[n]] = xi(s[e[n]]);
    return t;
  }
  return s;
}
function Co(s) {
  return [
    "__proto__",
    "prototype",
    "constructor"
  ].indexOf(s) === -1;
}
function na(s, t, e, i) {
  if (!Co(s))
    return;
  const n = t[s], o = e[s];
  I(n) && I(o) ? Re(n, o, i) : t[s] = xi(o);
}
function Re(s, t, e) {
  const i = V(t) ? t : [
    t
  ], n = i.length;
  if (!I(s))
    return s;
  e = e || {};
  const o = e.merger || na;
  let r;
  for (let a = 0; a < n; ++a) {
    if (r = i[a], !I(r))
      continue;
    const c = Object.keys(r);
    for (let l = 0, h = c.length; l < h; ++l)
      o(c[l], s, r, e);
  }
  return s;
}
function Te(s, t) {
  return Re(s, t, {
    merger: sa
  });
}
function sa(s, t, e) {
  if (!Co(s))
    return;
  const i = t[s], n = e[s];
  I(i) && I(n) ? Te(i, n) : Object.prototype.hasOwnProperty.call(t, s) || (t[s] = xi(n));
}
const Yn = {
  // Chart.helpers.core resolveObjectKey should resolve empty key to root object
  "": (s) => s,
  // default resolvers
  x: (s) => s.x,
  y: (s) => s.y
};
function oa(s) {
  const t = s.split("."), e = [];
  let i = "";
  for (const n of t)
    i += n, i.endsWith("\\") ? i = i.slice(0, -1) + "." : (e.push(i), i = "");
  return e;
}
function ra(s) {
  const t = oa(s);
  return (e) => {
    for (const i of t) {
      if (i === "")
        break;
      e = e && e[i];
    }
    return e;
  };
}
function Rt(s, t) {
  return (Yn[t] || (Yn[t] = ra(t)))(s);
}
function _n(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const Fe = (s) => typeof s < "u", Ft = (s) => typeof s == "function", Xn = (s, t) => {
  if (s.size !== t.size)
    return !1;
  for (const e of s)
    if (!t.has(e))
      return !1;
  return !0;
};
function aa(s) {
  return s.type === "mouseup" || s.type === "click" || s.type === "contextmenu";
}
const F = Math.PI, W = 2 * F, ca = W + F, wi = Number.POSITIVE_INFINITY, la = F / 180, q = F / 2, Bt = F / 4, Un = F * 2 / 3, kt = Math.log10, wt = Math.sign;
function ke(s, t, e) {
  return Math.abs(s - t) < e;
}
function qn(s) {
  const t = Math.round(s);
  s = ke(s, t, s / 1e3) ? t : s;
  const e = Math.pow(10, Math.floor(kt(s))), i = s / e;
  return (i <= 1 ? 1 : i <= 2 ? 2 : i <= 5 ? 5 : 10) * e;
}
function ha(s) {
  const t = [], e = Math.sqrt(s);
  let i;
  for (i = 1; i < e; i++)
    s % i === 0 && (t.push(i), t.push(s / i));
  return e === (e | 0) && t.push(e), t.sort((n, o) => n - o).pop(), t;
}
function da(s) {
  return typeof s == "symbol" || typeof s == "object" && s !== null && !(Symbol.toPrimitive in s || "toString" in s || "valueOf" in s);
}
function ce(s) {
  return !da(s) && !isNaN(parseFloat(s)) && isFinite(s);
}
function ua(s, t) {
  const e = Math.round(s);
  return e - t <= s && e + t >= s;
}
function Ao(s, t, e) {
  let i, n, o;
  for (i = 0, n = s.length; i < n; i++)
    o = s[i][e], isNaN(o) || (t.min = Math.min(t.min, o), t.max = Math.max(t.max, o));
}
function gt(s) {
  return s * (F / 180);
}
function Cn(s) {
  return s * (180 / F);
}
function Gn(s) {
  if (!Y(s))
    return;
  let t = 1, e = 0;
  for (; Math.round(s * t) / t !== s; )
    t *= 10, e++;
  return e;
}
function Po(s, t) {
  const e = t.x - s.x, i = t.y - s.y, n = Math.sqrt(e * e + i * i);
  let o = Math.atan2(i, e);
  return o < -0.5 * F && (o += W), {
    angle: o,
    distance: n
  };
}
function nn(s, t) {
  return Math.sqrt(Math.pow(t.x - s.x, 2) + Math.pow(t.y - s.y, 2));
}
function fa(s, t) {
  return (s - t + ca) % W - F;
}
function et(s) {
  return (s % W + W) % W;
}
function Le(s, t, e, i) {
  const n = et(s), o = et(t), r = et(e), a = et(o - n), c = et(r - n), l = et(n - o), h = et(n - r);
  return n === o || n === r || i && o === r || a > c && l < h;
}
function K(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function ga(s) {
  return K(s, -32768, 32767);
}
function Ct(s, t, e, i = 1e-6) {
  return s >= Math.min(t, e) - i && s <= Math.max(t, e) + i;
}
function An(s, t, e) {
  e = e || ((r) => s[r] < t);
  let i = s.length - 1, n = 0, o;
  for (; i - n > 1; )
    o = n + i >> 1, e(o) ? n = o : i = o;
  return {
    lo: n,
    hi: i
  };
}
const At = (s, t, e, i) => An(s, e, i ? (n) => {
  const o = s[n][t];
  return o < e || o === e && s[n + 1][t] === e;
} : (n) => s[n][t] < e), pa = (s, t, e) => An(s, e, (i) => s[i][t] >= e);
function ma(s, t, e) {
  let i = 0, n = s.length;
  for (; i < n && s[i] < t; )
    i++;
  for (; n > i && s[n - 1] > e; )
    n--;
  return i > 0 || n < s.length ? s.slice(i, n) : s;
}
const To = [
  "push",
  "pop",
  "shift",
  "splice",
  "unshift"
];
function ya(s, t) {
  if (s._chartjs) {
    s._chartjs.listeners.push(t);
    return;
  }
  Object.defineProperty(s, "_chartjs", {
    configurable: !0,
    enumerable: !1,
    value: {
      listeners: [
        t
      ]
    }
  }), To.forEach((e) => {
    const i = "_onData" + _n(e), n = s[e];
    Object.defineProperty(s, e, {
      configurable: !0,
      enumerable: !1,
      value(...o) {
        const r = n.apply(this, o);
        return s._chartjs.listeners.forEach((a) => {
          typeof a[i] == "function" && a[i](...o);
        }), r;
      }
    });
  });
}
function Kn(s, t) {
  const e = s._chartjs;
  if (!e)
    return;
  const i = e.listeners, n = i.indexOf(t);
  n !== -1 && i.splice(n, 1), !(i.length > 0) && (To.forEach((o) => {
    delete s[o];
  }), delete s._chartjs);
}
function ko(s) {
  const t = new Set(s);
  return t.size === s.length ? s : Array.from(t);
}
const Do = function() {
  return typeof window > "u" ? function(s) {
    return s();
  } : window.requestAnimationFrame;
}();
function Io(s, t) {
  let e = [], i = !1;
  return function(...n) {
    e = n, i || (i = !0, Do.call(window, () => {
      i = !1, s.apply(t, e);
    }));
  };
}
function ba(s, t) {
  let e;
  return function(...i) {
    return t ? (clearTimeout(e), e = setTimeout(s, t, i)) : s.apply(this, i), t;
  };
}
const Pn = (s) => s === "start" ? "left" : s === "end" ? "right" : "center", tt = (s, t, e) => s === "start" ? t : s === "end" ? e : (t + e) / 2, xa = (s, t, e, i) => s === (i ? "left" : "right") ? e : s === "center" ? (t + e) / 2 : t;
function Eo(s, t, e) {
  const i = t.length;
  let n = 0, o = i;
  if (s._sorted) {
    const { iScale: r, vScale: a, _parsed: c } = s, l = s.dataset && s.dataset.options ? s.dataset.options.spanGaps : null, h = r.axis, { min: d, max: u, minDefined: f, maxDefined: g } = r.getUserBounds();
    if (f) {
      if (n = Math.min(
        // @ts-expect-error Need to type _parsed
        At(c, h, d).lo,
        // @ts-expect-error Need to fix types on _lookupByKey
        e ? i : At(t, h, r.getPixelForValue(d)).lo
      ), l) {
        const p = c.slice(0, n + 1).reverse().findIndex((m) => !D(m[a.axis]));
        n -= Math.max(0, p);
      }
      n = K(n, 0, i - 1);
    }
    if (g) {
      let p = Math.max(
        // @ts-expect-error Need to type _parsed
        At(c, r.axis, u, !0).hi + 1,
        // @ts-expect-error Need to fix types on _lookupByKey
        e ? 0 : At(t, h, r.getPixelForValue(u), !0).hi + 1
      );
      if (l) {
        const m = c.slice(p - 1).findIndex((y) => !D(y[a.axis]));
        p += Math.max(0, m);
      }
      o = K(p, n, i) - n;
    } else
      o = i - n;
  }
  return {
    start: n,
    count: o
  };
}
function Oo(s) {
  const { xScale: t, yScale: e, _scaleRanges: i } = s, n = {
    xmin: t.min,
    xmax: t.max,
    ymin: e.min,
    ymax: e.max
  };
  if (!i)
    return s._scaleRanges = n, !0;
  const o = i.xmin !== t.min || i.xmax !== t.max || i.ymin !== e.min || i.ymax !== e.max;
  return Object.assign(i, n), o;
}
const Ge = (s) => s === 0 || s === 1, Qn = (s, t, e) => -(Math.pow(2, 10 * (s -= 1)) * Math.sin((s - t) * W / e)), Jn = (s, t, e) => Math.pow(2, -10 * s) * Math.sin((s - t) * W / e) + 1, De = {
  linear: (s) => s,
  easeInQuad: (s) => s * s,
  easeOutQuad: (s) => -s * (s - 2),
  easeInOutQuad: (s) => (s /= 0.5) < 1 ? 0.5 * s * s : -0.5 * (--s * (s - 2) - 1),
  easeInCubic: (s) => s * s * s,
  easeOutCubic: (s) => (s -= 1) * s * s + 1,
  easeInOutCubic: (s) => (s /= 0.5) < 1 ? 0.5 * s * s * s : 0.5 * ((s -= 2) * s * s + 2),
  easeInQuart: (s) => s * s * s * s,
  easeOutQuart: (s) => -((s -= 1) * s * s * s - 1),
  easeInOutQuart: (s) => (s /= 0.5) < 1 ? 0.5 * s * s * s * s : -0.5 * ((s -= 2) * s * s * s - 2),
  easeInQuint: (s) => s * s * s * s * s,
  easeOutQuint: (s) => (s -= 1) * s * s * s * s + 1,
  easeInOutQuint: (s) => (s /= 0.5) < 1 ? 0.5 * s * s * s * s * s : 0.5 * ((s -= 2) * s * s * s * s + 2),
  easeInSine: (s) => -Math.cos(s * q) + 1,
  easeOutSine: (s) => Math.sin(s * q),
  easeInOutSine: (s) => -0.5 * (Math.cos(F * s) - 1),
  easeInExpo: (s) => s === 0 ? 0 : Math.pow(2, 10 * (s - 1)),
  easeOutExpo: (s) => s === 1 ? 1 : -Math.pow(2, -10 * s) + 1,
  easeInOutExpo: (s) => Ge(s) ? s : s < 0.5 ? 0.5 * Math.pow(2, 10 * (s * 2 - 1)) : 0.5 * (-Math.pow(2, -10 * (s * 2 - 1)) + 2),
  easeInCirc: (s) => s >= 1 ? s : -(Math.sqrt(1 - s * s) - 1),
  easeOutCirc: (s) => Math.sqrt(1 - (s -= 1) * s),
  easeInOutCirc: (s) => (s /= 0.5) < 1 ? -0.5 * (Math.sqrt(1 - s * s) - 1) : 0.5 * (Math.sqrt(1 - (s -= 2) * s) + 1),
  easeInElastic: (s) => Ge(s) ? s : Qn(s, 0.075, 0.3),
  easeOutElastic: (s) => Ge(s) ? s : Jn(s, 0.075, 0.3),
  easeInOutElastic(s) {
    return Ge(s) ? s : s < 0.5 ? 0.5 * Qn(s * 2, 0.1125, 0.45) : 0.5 + 0.5 * Jn(s * 2 - 1, 0.1125, 0.45);
  },
  easeInBack(s) {
    return s * s * ((1.70158 + 1) * s - 1.70158);
  },
  easeOutBack(s) {
    return (s -= 1) * s * ((1.70158 + 1) * s + 1.70158) + 1;
  },
  easeInOutBack(s) {
    let t = 1.70158;
    return (s /= 0.5) < 1 ? 0.5 * (s * s * (((t *= 1.525) + 1) * s - t)) : 0.5 * ((s -= 2) * s * (((t *= 1.525) + 1) * s + t) + 2);
  },
  easeInBounce: (s) => 1 - De.easeOutBounce(1 - s),
  easeOutBounce(s) {
    return s < 1 / 2.75 ? 7.5625 * s * s : s < 2 / 2.75 ? 7.5625 * (s -= 1.5 / 2.75) * s + 0.75 : s < 2.5 / 2.75 ? 7.5625 * (s -= 2.25 / 2.75) * s + 0.9375 : 7.5625 * (s -= 2.625 / 2.75) * s + 0.984375;
  },
  easeInOutBounce: (s) => s < 0.5 ? De.easeInBounce(s * 2) * 0.5 : De.easeOutBounce(s * 2 - 1) * 0.5 + 0.5
};
function Tn(s) {
  if (s && typeof s == "object") {
    const t = s.toString();
    return t === "[object CanvasPattern]" || t === "[object CanvasGradient]";
  }
  return !1;
}
function Zn(s) {
  return Tn(s) ? s : new Oe(s);
}
function Ni(s) {
  return Tn(s) ? s : new Oe(s).saturate(0.5).darken(0.1).hexString();
}
const wa = [
  "x",
  "y",
  "borderWidth",
  "radius",
  "tension"
], va = [
  "color",
  "borderColor",
  "backgroundColor"
];
function Ma(s) {
  s.set("animation", {
    delay: void 0,
    duration: 1e3,
    easing: "easeOutQuart",
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0
  }), s.describe("animation", {
    _fallback: !1,
    _indexable: !1,
    _scriptable: (t) => t !== "onProgress" && t !== "onComplete" && t !== "fn"
  }), s.set("animations", {
    colors: {
      type: "color",
      properties: va
    },
    numbers: {
      type: "number",
      properties: wa
    }
  }), s.describe("animations", {
    _fallback: "animation"
  }), s.set("transitions", {
    active: {
      animation: {
        duration: 400
      }
    },
    resize: {
      animation: {
        duration: 0
      }
    },
    show: {
      animations: {
        colors: {
          from: "transparent"
        },
        visible: {
          type: "boolean",
          duration: 0
        }
      }
    },
    hide: {
      animations: {
        colors: {
          to: "transparent"
        },
        visible: {
          type: "boolean",
          easing: "linear",
          fn: (t) => t | 0
        }
      }
    }
  });
}
function Sa(s) {
  s.set("layout", {
    autoPadding: !0,
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
}
const ts = /* @__PURE__ */ new Map();
function _a(s, t) {
  t = t || {};
  const e = s + JSON.stringify(t);
  let i = ts.get(e);
  return i || (i = new Intl.NumberFormat(s, t), ts.set(e, i)), i;
}
function He(s, t, e) {
  return _a(t, e).format(s);
}
const Ro = {
  values(s) {
    return V(s) ? s : "" + s;
  },
  numeric(s, t, e) {
    if (s === 0)
      return "0";
    const i = this.chart.options.locale;
    let n, o = s;
    if (e.length > 1) {
      const l = Math.max(Math.abs(e[0].value), Math.abs(e[e.length - 1].value));
      (l < 1e-4 || l > 1e15) && (n = "scientific"), o = Ca(s, e);
    }
    const r = kt(Math.abs(o)), a = isNaN(r) ? 1 : Math.max(Math.min(-1 * Math.floor(r), 20), 0), c = {
      notation: n,
      minimumFractionDigits: a,
      maximumFractionDigits: a
    };
    return Object.assign(c, this.options.ticks.format), He(s, i, c);
  },
  logarithmic(s, t, e) {
    if (s === 0)
      return "0";
    const i = e[t].significand || s / Math.pow(10, Math.floor(kt(s)));
    return [
      1,
      2,
      3,
      5,
      10,
      15
    ].includes(i) || t > 0.8 * e.length ? Ro.numeric.call(this, s, t, e) : "";
  }
};
function Ca(s, t) {
  let e = t.length > 3 ? t[2].value - t[1].value : t[1].value - t[0].value;
  return Math.abs(e) >= 1 && s !== Math.floor(s) && (e = s - Math.floor(s)), e;
}
var Ti = {
  formatters: Ro
};
function Aa(s) {
  s.set("scale", {
    display: !0,
    offset: !1,
    reverse: !1,
    beginAtZero: !1,
    bounds: "ticks",
    clip: !0,
    grace: 0,
    grid: {
      display: !0,
      lineWidth: 1,
      drawOnChartArea: !0,
      drawTicks: !0,
      tickLength: 8,
      tickWidth: (t, e) => e.lineWidth,
      tickColor: (t, e) => e.color,
      offset: !1
    },
    border: {
      display: !0,
      dash: [],
      dashOffset: 0,
      width: 1
    },
    title: {
      display: !1,
      text: "",
      padding: {
        top: 4,
        bottom: 4
      }
    },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: !1,
      textStrokeWidth: 0,
      textStrokeColor: "",
      padding: 3,
      display: !0,
      autoSkip: !0,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: Ti.formatters.values,
      minor: {},
      major: {},
      align: "center",
      crossAlign: "near",
      showLabelBackdrop: !1,
      backdropColor: "rgba(255, 255, 255, 0.75)",
      backdropPadding: 2
    }
  }), s.route("scale.ticks", "color", "", "color"), s.route("scale.grid", "color", "", "borderColor"), s.route("scale.border", "color", "", "borderColor"), s.route("scale.title", "color", "", "color"), s.describe("scale", {
    _fallback: !1,
    _scriptable: (t) => !t.startsWith("before") && !t.startsWith("after") && t !== "callback" && t !== "parser",
    _indexable: (t) => t !== "borderDash" && t !== "tickBorderDash" && t !== "dash"
  }), s.describe("scales", {
    _fallback: "scale"
  }), s.describe("scale.ticks", {
    _scriptable: (t) => t !== "backdropPadding" && t !== "callback",
    _indexable: (t) => t !== "backdropPadding"
  });
}
const qt = /* @__PURE__ */ Object.create(null), sn = /* @__PURE__ */ Object.create(null);
function Ie(s, t) {
  if (!t)
    return s;
  const e = t.split(".");
  for (let i = 0, n = e.length; i < n; ++i) {
    const o = e[i];
    s = s[o] || (s[o] = /* @__PURE__ */ Object.create(null));
  }
  return s;
}
function Bi(s, t, e) {
  return typeof t == "string" ? Re(Ie(s, t), e) : Re(Ie(s, ""), t);
}
class Pa {
  constructor(t, e) {
    this.animation = void 0, this.backgroundColor = "rgba(0,0,0,0.1)", this.borderColor = "rgba(0,0,0,0.1)", this.color = "#666", this.datasets = {}, this.devicePixelRatio = (i) => i.chart.platform.getDevicePixelRatio(), this.elements = {}, this.events = [
      "mousemove",
      "mouseout",
      "click",
      "touchstart",
      "touchmove"
    ], this.font = {
      family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
      size: 12,
      style: "normal",
      lineHeight: 1.2,
      weight: null
    }, this.hover = {}, this.hoverBackgroundColor = (i, n) => Ni(n.backgroundColor), this.hoverBorderColor = (i, n) => Ni(n.borderColor), this.hoverColor = (i, n) => Ni(n.color), this.indexAxis = "x", this.interaction = {
      mode: "nearest",
      intersect: !0,
      includeInvisible: !1
    }, this.maintainAspectRatio = !0, this.onHover = null, this.onClick = null, this.parsing = !0, this.plugins = {}, this.responsive = !0, this.scale = void 0, this.scales = {}, this.showLine = !0, this.drawActiveElementsOnTop = !0, this.describe(t), this.apply(e);
  }
  set(t, e) {
    return Bi(this, t, e);
  }
  get(t) {
    return Ie(this, t);
  }
  describe(t, e) {
    return Bi(sn, t, e);
  }
  override(t, e) {
    return Bi(qt, t, e);
  }
  route(t, e, i, n) {
    const o = Ie(this, t), r = Ie(this, i), a = "_" + e;
    Object.defineProperties(o, {
      [a]: {
        value: o[e],
        writable: !0
      },
      [e]: {
        enumerable: !0,
        get() {
          const c = this[a], l = r[n];
          return I(c) ? Object.assign({}, l, c) : P(c, l);
        },
        set(c) {
          this[a] = c;
        }
      }
    });
  }
  apply(t) {
    t.forEach((e) => e(this));
  }
}
var $ = /* @__PURE__ */ new Pa({
  _scriptable: (s) => !s.startsWith("on"),
  _indexable: (s) => s !== "events",
  hover: {
    _fallback: "interaction"
  },
  interaction: {
    _scriptable: !1,
    _indexable: !1
  }
}, [
  Ma,
  Sa,
  Aa
]);
function Ta(s) {
  return !s || D(s.size) || D(s.family) ? null : (s.style ? s.style + " " : "") + (s.weight ? s.weight + " " : "") + s.size + "px " + s.family;
}
function vi(s, t, e, i, n) {
  let o = t[n];
  return o || (o = t[n] = s.measureText(n).width, e.push(n)), o > i && (i = o), i;
}
function ka(s, t, e, i) {
  i = i || {};
  let n = i.data = i.data || {}, o = i.garbageCollect = i.garbageCollect || [];
  i.font !== t && (n = i.data = {}, o = i.garbageCollect = [], i.font = t), s.save(), s.font = t;
  let r = 0;
  const a = e.length;
  let c, l, h, d, u;
  for (c = 0; c < a; c++)
    if (d = e[c], d != null && !V(d))
      r = vi(s, n, o, r, d);
    else if (V(d))
      for (l = 0, h = d.length; l < h; l++)
        u = d[l], u != null && !V(u) && (r = vi(s, n, o, r, u));
  s.restore();
  const f = o.length / 2;
  if (f > e.length) {
    for (c = 0; c < f; c++)
      delete n[o[c]];
    o.splice(0, f);
  }
  return r;
}
function Vt(s, t, e) {
  const i = s.currentDevicePixelRatio, n = e !== 0 ? Math.max(e / 2, 0.5) : 0;
  return Math.round((t - n) * i) / i + n;
}
function es(s, t) {
  !t && !s || (t = t || s.getContext("2d"), t.save(), t.resetTransform(), t.clearRect(0, 0, s.width, s.height), t.restore());
}
function on(s, t, e, i) {
  Fo(s, t, e, i, null);
}
function Fo(s, t, e, i, n) {
  let o, r, a, c, l, h, d, u;
  const f = t.pointStyle, g = t.rotation, p = t.radius;
  let m = (g || 0) * la;
  if (f && typeof f == "object" && (o = f.toString(), o === "[object HTMLImageElement]" || o === "[object HTMLCanvasElement]")) {
    s.save(), s.translate(e, i), s.rotate(m), s.drawImage(f, -f.width / 2, -f.height / 2, f.width, f.height), s.restore();
    return;
  }
  if (!(isNaN(p) || p <= 0)) {
    switch (s.beginPath(), f) {
      default:
        n ? s.ellipse(e, i, n / 2, p, 0, 0, W) : s.arc(e, i, p, 0, W), s.closePath();
        break;
      case "triangle":
        h = n ? n / 2 : p, s.moveTo(e + Math.sin(m) * h, i - Math.cos(m) * p), m += Un, s.lineTo(e + Math.sin(m) * h, i - Math.cos(m) * p), m += Un, s.lineTo(e + Math.sin(m) * h, i - Math.cos(m) * p), s.closePath();
        break;
      case "rectRounded":
        l = p * 0.516, c = p - l, r = Math.cos(m + Bt) * c, d = Math.cos(m + Bt) * (n ? n / 2 - l : c), a = Math.sin(m + Bt) * c, u = Math.sin(m + Bt) * (n ? n / 2 - l : c), s.arc(e - d, i - a, l, m - F, m - q), s.arc(e + u, i - r, l, m - q, m), s.arc(e + d, i + a, l, m, m + q), s.arc(e - u, i + r, l, m + q, m + F), s.closePath();
        break;
      case "rect":
        if (!g) {
          c = Math.SQRT1_2 * p, h = n ? n / 2 : c, s.rect(e - h, i - c, 2 * h, 2 * c);
          break;
        }
        m += Bt;
      case "rectRot":
        d = Math.cos(m) * (n ? n / 2 : p), r = Math.cos(m) * p, a = Math.sin(m) * p, u = Math.sin(m) * (n ? n / 2 : p), s.moveTo(e - d, i - a), s.lineTo(e + u, i - r), s.lineTo(e + d, i + a), s.lineTo(e - u, i + r), s.closePath();
        break;
      case "crossRot":
        m += Bt;
      case "cross":
        d = Math.cos(m) * (n ? n / 2 : p), r = Math.cos(m) * p, a = Math.sin(m) * p, u = Math.sin(m) * (n ? n / 2 : p), s.moveTo(e - d, i - a), s.lineTo(e + d, i + a), s.moveTo(e + u, i - r), s.lineTo(e - u, i + r);
        break;
      case "star":
        d = Math.cos(m) * (n ? n / 2 : p), r = Math.cos(m) * p, a = Math.sin(m) * p, u = Math.sin(m) * (n ? n / 2 : p), s.moveTo(e - d, i - a), s.lineTo(e + d, i + a), s.moveTo(e + u, i - r), s.lineTo(e - u, i + r), m += Bt, d = Math.cos(m) * (n ? n / 2 : p), r = Math.cos(m) * p, a = Math.sin(m) * p, u = Math.sin(m) * (n ? n / 2 : p), s.moveTo(e - d, i - a), s.lineTo(e + d, i + a), s.moveTo(e + u, i - r), s.lineTo(e - u, i + r);
        break;
      case "line":
        r = n ? n / 2 : Math.cos(m) * p, a = Math.sin(m) * p, s.moveTo(e - r, i - a), s.lineTo(e + r, i + a);
        break;
      case "dash":
        s.moveTo(e, i), s.lineTo(e + Math.cos(m) * (n ? n / 2 : p), i + Math.sin(m) * p);
        break;
      case !1:
        s.closePath();
        break;
    }
    s.fill(), t.borderWidth > 0 && s.stroke();
  }
}
function Pt(s, t, e) {
  return e = e || 0.5, !t || s && s.x > t.left - e && s.x < t.right + e && s.y > t.top - e && s.y < t.bottom + e;
}
function ki(s, t) {
  s.save(), s.beginPath(), s.rect(t.left, t.top, t.right - t.left, t.bottom - t.top), s.clip();
}
function Di(s) {
  s.restore();
}
function Da(s, t, e, i, n) {
  if (!t)
    return s.lineTo(e.x, e.y);
  if (n === "middle") {
    const o = (t.x + e.x) / 2;
    s.lineTo(o, t.y), s.lineTo(o, e.y);
  } else
    n === "after" != !!i ? s.lineTo(t.x, e.y) : s.lineTo(e.x, t.y);
  s.lineTo(e.x, e.y);
}
function Ia(s, t, e, i) {
  if (!t)
    return s.lineTo(e.x, e.y);
  s.bezierCurveTo(i ? t.cp1x : t.cp2x, i ? t.cp1y : t.cp2y, i ? e.cp2x : e.cp1x, i ? e.cp2y : e.cp1y, e.x, e.y);
}
function Ea(s, t) {
  t.translation && s.translate(t.translation[0], t.translation[1]), D(t.rotation) || s.rotate(t.rotation), t.color && (s.fillStyle = t.color), t.textAlign && (s.textAlign = t.textAlign), t.textBaseline && (s.textBaseline = t.textBaseline);
}
function Oa(s, t, e, i, n) {
  if (n.strikethrough || n.underline) {
    const o = s.measureText(i), r = t - o.actualBoundingBoxLeft, a = t + o.actualBoundingBoxRight, c = e - o.actualBoundingBoxAscent, l = e + o.actualBoundingBoxDescent, h = n.strikethrough ? (c + l) / 2 : l;
    s.strokeStyle = s.fillStyle, s.beginPath(), s.lineWidth = n.decorationWidth || 2, s.moveTo(r, h), s.lineTo(a, h), s.stroke();
  }
}
function Ra(s, t) {
  const e = s.fillStyle;
  s.fillStyle = t.color, s.fillRect(t.left, t.top, t.width, t.height), s.fillStyle = e;
}
function Gt(s, t, e, i, n, o = {}) {
  const r = V(t) ? t : [
    t
  ], a = o.strokeWidth > 0 && o.strokeColor !== "";
  let c, l;
  for (s.save(), s.font = n.string, Ea(s, o), c = 0; c < r.length; ++c)
    l = r[c], o.backdrop && Ra(s, o.backdrop), a && (o.strokeColor && (s.strokeStyle = o.strokeColor), D(o.strokeWidth) || (s.lineWidth = o.strokeWidth), s.strokeText(l, e, i, o.maxWidth)), s.fillText(l, e, i, o.maxWidth), Oa(s, e, i, l, o), i += Number(n.lineHeight);
  s.restore();
}
function ze(s, t) {
  const { x: e, y: i, w: n, h: o, radius: r } = t;
  s.arc(e + r.topLeft, i + r.topLeft, r.topLeft, 1.5 * F, F, !0), s.lineTo(e, i + o - r.bottomLeft), s.arc(e + r.bottomLeft, i + o - r.bottomLeft, r.bottomLeft, F, q, !0), s.lineTo(e + n - r.bottomRight, i + o), s.arc(e + n - r.bottomRight, i + o - r.bottomRight, r.bottomRight, q, 0, !0), s.lineTo(e + n, i + r.topRight), s.arc(e + n - r.topRight, i + r.topRight, r.topRight, 0, -q, !0), s.lineTo(e + r.topLeft, i);
}
const Fa = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/, La = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function za(s, t) {
  const e = ("" + s).match(Fa);
  if (!e || e[1] === "normal")
    return t * 1.2;
  switch (s = +e[2], e[3]) {
    case "px":
      return s;
    case "%":
      s /= 100;
      break;
  }
  return t * s;
}
const Na = (s) => +s || 0;
function kn(s, t) {
  const e = {}, i = I(t), n = i ? Object.keys(t) : t, o = I(s) ? i ? (r) => P(s[r], s[t[r]]) : (r) => s[r] : () => s;
  for (const r of n)
    e[r] = Na(o(r));
  return e;
}
function Lo(s) {
  return kn(s, {
    top: "y",
    right: "x",
    bottom: "y",
    left: "x"
  });
}
function Xt(s) {
  return kn(s, [
    "topLeft",
    "topRight",
    "bottomLeft",
    "bottomRight"
  ]);
}
function nt(s) {
  const t = Lo(s);
  return t.width = t.left + t.right, t.height = t.top + t.bottom, t;
}
function G(s, t) {
  s = s || {}, t = t || $.font;
  let e = P(s.size, t.size);
  typeof e == "string" && (e = parseInt(e, 10));
  let i = P(s.style, t.style);
  i && !("" + i).match(La) && (console.warn('Invalid font style specified: "' + i + '"'), i = void 0);
  const n = {
    family: P(s.family, t.family),
    lineHeight: za(P(s.lineHeight, t.lineHeight), e),
    size: e,
    style: i,
    weight: P(s.weight, t.weight),
    string: ""
  };
  return n.string = Ta(n), n;
}
function ve(s, t, e, i) {
  let n = !0, o, r, a;
  for (o = 0, r = s.length; o < r; ++o)
    if (a = s[o], a !== void 0 && (t !== void 0 && typeof a == "function" && (a = a(t), n = !1), e !== void 0 && V(a) && (a = a[e % a.length], n = !1), a !== void 0))
      return i && !n && (i.cacheable = !1), a;
}
function Ba(s, t, e) {
  const { min: i, max: n } = s, o = _o(t, (n - i) / 2), r = (a, c) => e && a === 0 ? 0 : a + c;
  return {
    min: r(i, -Math.abs(o)),
    max: r(n, o)
  };
}
function Lt(s, t) {
  return Object.assign(Object.create(s), t);
}
function Dn(s, t = [
  ""
], e, i, n = () => s[0]) {
  const o = e || s;
  typeof i > "u" && (i = Vo("_fallback", s));
  const r = {
    [Symbol.toStringTag]: "Object",
    _cacheable: !0,
    _scopes: s,
    _rootScopes: o,
    _fallback: i,
    _getTarget: n,
    override: (a) => Dn([
      a,
      ...s
    ], t, o, i)
  };
  return new Proxy(r, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(a, c) {
      return delete a[c], delete a._keys, delete s[0][c], !0;
    },
    /**
    * A trap for getting property values.
    */
    get(a, c) {
      return No(a, c, () => Ua(c, t, s, a));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(a, c) {
      return Reflect.getOwnPropertyDescriptor(a._scopes[0], c);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(s[0]);
    },
    /**
    * A trap for the in operator.
    */
    has(a, c) {
      return ns(a).includes(c);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys(a) {
      return ns(a);
    },
    /**
    * A trap for setting property values.
    */
    set(a, c, l) {
      const h = a._storage || (a._storage = n());
      return a[c] = h[c] = l, delete a._keys, !0;
    }
  });
}
function le(s, t, e, i) {
  const n = {
    _cacheable: !1,
    _proxy: s,
    _context: t,
    _subProxy: e,
    _stack: /* @__PURE__ */ new Set(),
    _descriptors: zo(s, i),
    setContext: (o) => le(s, o, e, i),
    override: (o) => le(s.override(o), t, e, i)
  };
  return new Proxy(n, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(o, r) {
      return delete o[r], delete s[r], !0;
    },
    /**
    * A trap for getting property values.
    */
    get(o, r, a) {
      return No(o, r, () => Wa(o, r, a));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(o, r) {
      return o._descriptors.allKeys ? Reflect.has(s, r) ? {
        enumerable: !0,
        configurable: !0
      } : void 0 : Reflect.getOwnPropertyDescriptor(s, r);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(s);
    },
    /**
    * A trap for the in operator.
    */
    has(o, r) {
      return Reflect.has(s, r);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys() {
      return Reflect.ownKeys(s);
    },
    /**
    * A trap for setting property values.
    */
    set(o, r, a) {
      return s[r] = a, delete o[r], !0;
    }
  });
}
function zo(s, t = {
  scriptable: !0,
  indexable: !0
}) {
  const { _scriptable: e = t.scriptable, _indexable: i = t.indexable, _allKeys: n = t.allKeys } = s;
  return {
    allKeys: n,
    scriptable: e,
    indexable: i,
    isScriptable: Ft(e) ? e : () => e,
    isIndexable: Ft(i) ? i : () => i
  };
}
const Va = (s, t) => s ? s + _n(t) : t, In = (s, t) => I(t) && s !== "adapters" && (Object.getPrototypeOf(t) === null || t.constructor === Object);
function No(s, t, e) {
  if (Object.prototype.hasOwnProperty.call(s, t) || t === "constructor")
    return s[t];
  const i = e();
  return s[t] = i, i;
}
function Wa(s, t, e) {
  const { _proxy: i, _context: n, _subProxy: o, _descriptors: r } = s;
  let a = i[t];
  return Ft(a) && r.isScriptable(t) && (a = Ha(t, a, s, e)), V(a) && a.length && (a = $a(t, a, s, r.isIndexable)), In(t, a) && (a = le(a, n, o && o[t], r)), a;
}
function Ha(s, t, e, i) {
  const { _proxy: n, _context: o, _subProxy: r, _stack: a } = e;
  if (a.has(s))
    throw new Error("Recursion detected: " + Array.from(a).join("->") + "->" + s);
  a.add(s);
  let c = t(o, r || i);
  return a.delete(s), In(s, c) && (c = En(n._scopes, n, s, c)), c;
}
function $a(s, t, e, i) {
  const { _proxy: n, _context: o, _subProxy: r, _descriptors: a } = e;
  if (typeof o.index < "u" && i(s))
    return t[o.index % t.length];
  if (I(t[0])) {
    const c = t, l = n._scopes.filter((h) => h !== c);
    t = [];
    for (const h of c) {
      const d = En(l, n, s, h);
      t.push(le(d, o, r && r[s], a));
    }
  }
  return t;
}
function Bo(s, t, e) {
  return Ft(s) ? s(t, e) : s;
}
const ja = (s, t) => s === !0 ? t : typeof s == "string" ? Rt(t, s) : void 0;
function Ya(s, t, e, i, n) {
  for (const o of t) {
    const r = ja(e, o);
    if (r) {
      s.add(r);
      const a = Bo(r._fallback, e, n);
      if (typeof a < "u" && a !== e && a !== i)
        return a;
    } else if (r === !1 && typeof i < "u" && e !== i)
      return null;
  }
  return !1;
}
function En(s, t, e, i) {
  const n = t._rootScopes, o = Bo(t._fallback, e, i), r = [
    ...s,
    ...n
  ], a = /* @__PURE__ */ new Set();
  a.add(i);
  let c = is(a, r, e, o || e, i);
  return c === null || typeof o < "u" && o !== e && (c = is(a, r, o, c, i), c === null) ? !1 : Dn(Array.from(a), [
    ""
  ], n, o, () => Xa(t, e, i));
}
function is(s, t, e, i, n) {
  for (; e; )
    e = Ya(s, t, e, i, n);
  return e;
}
function Xa(s, t, e) {
  const i = s._getTarget();
  t in i || (i[t] = {});
  const n = i[t];
  return V(n) && I(e) ? e : n || {};
}
function Ua(s, t, e, i) {
  let n;
  for (const o of t)
    if (n = Vo(Va(o, s), e), typeof n < "u")
      return In(s, n) ? En(e, i, s, n) : n;
}
function Vo(s, t) {
  for (const e of t) {
    if (!e)
      continue;
    const i = e[s];
    if (typeof i < "u")
      return i;
  }
}
function ns(s) {
  let t = s._keys;
  return t || (t = s._keys = qa(s._scopes)), t;
}
function qa(s) {
  const t = /* @__PURE__ */ new Set();
  for (const e of s)
    for (const i of Object.keys(e).filter((n) => !n.startsWith("_")))
      t.add(i);
  return Array.from(t);
}
function Wo(s, t, e, i) {
  const { iScale: n } = s, { key: o = "r" } = this._parsing, r = new Array(i);
  let a, c, l, h;
  for (a = 0, c = i; a < c; ++a)
    l = a + e, h = t[l], r[a] = {
      r: n.parse(Rt(h, o), l)
    };
  return r;
}
const Ga = Number.EPSILON || 1e-14, he = (s, t) => t < s.length && !s[t].skip && s[t], Ho = (s) => s === "x" ? "y" : "x";
function Ka(s, t, e, i) {
  const n = s.skip ? t : s, o = t, r = e.skip ? t : e, a = nn(o, n), c = nn(r, o);
  let l = a / (a + c), h = c / (a + c);
  l = isNaN(l) ? 0 : l, h = isNaN(h) ? 0 : h;
  const d = i * l, u = i * h;
  return {
    previous: {
      x: o.x - d * (r.x - n.x),
      y: o.y - d * (r.y - n.y)
    },
    next: {
      x: o.x + u * (r.x - n.x),
      y: o.y + u * (r.y - n.y)
    }
  };
}
function Qa(s, t, e) {
  const i = s.length;
  let n, o, r, a, c, l = he(s, 0);
  for (let h = 0; h < i - 1; ++h)
    if (c = l, l = he(s, h + 1), !(!c || !l)) {
      if (ke(t[h], 0, Ga)) {
        e[h] = e[h + 1] = 0;
        continue;
      }
      n = e[h] / t[h], o = e[h + 1] / t[h], a = Math.pow(n, 2) + Math.pow(o, 2), !(a <= 9) && (r = 3 / Math.sqrt(a), e[h] = n * r * t[h], e[h + 1] = o * r * t[h]);
    }
}
function Ja(s, t, e = "x") {
  const i = Ho(e), n = s.length;
  let o, r, a, c = he(s, 0);
  for (let l = 0; l < n; ++l) {
    if (r = a, a = c, c = he(s, l + 1), !a)
      continue;
    const h = a[e], d = a[i];
    r && (o = (h - r[e]) / 3, a[`cp1${e}`] = h - o, a[`cp1${i}`] = d - o * t[l]), c && (o = (c[e] - h) / 3, a[`cp2${e}`] = h + o, a[`cp2${i}`] = d + o * t[l]);
  }
}
function Za(s, t = "x") {
  const e = Ho(t), i = s.length, n = Array(i).fill(0), o = Array(i);
  let r, a, c, l = he(s, 0);
  for (r = 0; r < i; ++r)
    if (a = c, c = l, l = he(s, r + 1), !!c) {
      if (l) {
        const h = l[t] - c[t];
        n[r] = h !== 0 ? (l[e] - c[e]) / h : 0;
      }
      o[r] = a ? l ? wt(n[r - 1]) !== wt(n[r]) ? 0 : (n[r - 1] + n[r]) / 2 : n[r - 1] : n[r];
    }
  Qa(s, n, o), Ja(s, o, t);
}
function Ke(s, t, e) {
  return Math.max(Math.min(s, e), t);
}
function tc(s, t) {
  let e, i, n, o, r, a = Pt(s[0], t);
  for (e = 0, i = s.length; e < i; ++e)
    r = o, o = a, a = e < i - 1 && Pt(s[e + 1], t), o && (n = s[e], r && (n.cp1x = Ke(n.cp1x, t.left, t.right), n.cp1y = Ke(n.cp1y, t.top, t.bottom)), a && (n.cp2x = Ke(n.cp2x, t.left, t.right), n.cp2y = Ke(n.cp2y, t.top, t.bottom)));
}
function ec(s, t, e, i, n) {
  let o, r, a, c;
  if (t.spanGaps && (s = s.filter((l) => !l.skip)), t.cubicInterpolationMode === "monotone")
    Za(s, n);
  else {
    let l = i ? s[s.length - 1] : s[0];
    for (o = 0, r = s.length; o < r; ++o)
      a = s[o], c = Ka(l, a, s[Math.min(o + 1, r - (i ? 0 : 1)) % r], t.tension), a.cp1x = c.previous.x, a.cp1y = c.previous.y, a.cp2x = c.next.x, a.cp2y = c.next.y, l = a;
  }
  t.capBezierPoints && tc(s, e);
}
function On() {
  return typeof window < "u" && typeof document < "u";
}
function Rn(s) {
  let t = s.parentNode;
  return t && t.toString() === "[object ShadowRoot]" && (t = t.host), t;
}
function Mi(s, t, e) {
  let i;
  return typeof s == "string" ? (i = parseInt(s, 10), s.indexOf("%") !== -1 && (i = i / 100 * t.parentNode[e])) : i = s, i;
}
const Ii = (s) => s.ownerDocument.defaultView.getComputedStyle(s, null);
function ic(s, t) {
  return Ii(s).getPropertyValue(t);
}
const nc = [
  "top",
  "right",
  "bottom",
  "left"
];
function Ut(s, t, e) {
  const i = {};
  e = e ? "-" + e : "";
  for (let n = 0; n < 4; n++) {
    const o = nc[n];
    i[o] = parseFloat(s[t + "-" + o + e]) || 0;
  }
  return i.width = i.left + i.right, i.height = i.top + i.bottom, i;
}
const sc = (s, t, e) => (s > 0 || t > 0) && (!e || !e.shadowRoot);
function oc(s, t) {
  const e = s.touches, i = e && e.length ? e[0] : s, { offsetX: n, offsetY: o } = i;
  let r = !1, a, c;
  if (sc(n, o, s.target))
    a = n, c = o;
  else {
    const l = t.getBoundingClientRect();
    a = i.clientX - l.left, c = i.clientY - l.top, r = !0;
  }
  return {
    x: a,
    y: c,
    box: r
  };
}
function $t(s, t) {
  if ("native" in s)
    return s;
  const { canvas: e, currentDevicePixelRatio: i } = t, n = Ii(e), o = n.boxSizing === "border-box", r = Ut(n, "padding"), a = Ut(n, "border", "width"), { x: c, y: l, box: h } = oc(s, e), d = r.left + (h && a.left), u = r.top + (h && a.top);
  let { width: f, height: g } = t;
  return o && (f -= r.width + a.width, g -= r.height + a.height), {
    x: Math.round((c - d) / f * e.width / i),
    y: Math.round((l - u) / g * e.height / i)
  };
}
function rc(s, t, e) {
  let i, n;
  if (t === void 0 || e === void 0) {
    const o = s && Rn(s);
    if (!o)
      t = s.clientWidth, e = s.clientHeight;
    else {
      const r = o.getBoundingClientRect(), a = Ii(o), c = Ut(a, "border", "width"), l = Ut(a, "padding");
      t = r.width - l.width - c.width, e = r.height - l.height - c.height, i = Mi(a.maxWidth, o, "clientWidth"), n = Mi(a.maxHeight, o, "clientHeight");
    }
  }
  return {
    width: t,
    height: e,
    maxWidth: i || wi,
    maxHeight: n || wi
  };
}
const Qe = (s) => Math.round(s * 10) / 10;
function ac(s, t, e, i) {
  const n = Ii(s), o = Ut(n, "margin"), r = Mi(n.maxWidth, s, "clientWidth") || wi, a = Mi(n.maxHeight, s, "clientHeight") || wi, c = rc(s, t, e);
  let { width: l, height: h } = c;
  if (n.boxSizing === "content-box") {
    const u = Ut(n, "border", "width"), f = Ut(n, "padding");
    l -= f.width + u.width, h -= f.height + u.height;
  }
  return l = Math.max(0, l - o.width), h = Math.max(0, i ? l / i : h - o.height), l = Qe(Math.min(l, r, c.maxWidth)), h = Qe(Math.min(h, a, c.maxHeight)), l && !h && (h = Qe(l / 2)), (t !== void 0 || e !== void 0) && i && c.height && h > c.height && (h = c.height, l = Qe(Math.floor(h * i))), {
    width: l,
    height: h
  };
}
function ss(s, t, e) {
  const i = t || 1, n = Math.floor(s.height * i), o = Math.floor(s.width * i);
  s.height = Math.floor(s.height), s.width = Math.floor(s.width);
  const r = s.canvas;
  return r.style && (e || !r.style.height && !r.style.width) && (r.style.height = `${s.height}px`, r.style.width = `${s.width}px`), s.currentDevicePixelRatio !== i || r.height !== n || r.width !== o ? (s.currentDevicePixelRatio = i, r.height = n, r.width = o, s.ctx.setTransform(i, 0, 0, i, 0, 0), !0) : !1;
}
const cc = function() {
  let s = !1;
  try {
    const t = {
      get passive() {
        return s = !0, !1;
      }
    };
    On() && (window.addEventListener("test", null, t), window.removeEventListener("test", null, t));
  } catch {
  }
  return s;
}();
function os(s, t) {
  const e = ic(s, t), i = e && e.match(/^(\d+)(\.\d+)?px$/);
  return i ? +i[1] : void 0;
}
function jt(s, t, e, i) {
  return {
    x: s.x + e * (t.x - s.x),
    y: s.y + e * (t.y - s.y)
  };
}
function lc(s, t, e, i) {
  return {
    x: s.x + e * (t.x - s.x),
    y: i === "middle" ? e < 0.5 ? s.y : t.y : i === "after" ? e < 1 ? s.y : t.y : e > 0 ? t.y : s.y
  };
}
function hc(s, t, e, i) {
  const n = {
    x: s.cp2x,
    y: s.cp2y
  }, o = {
    x: t.cp1x,
    y: t.cp1y
  }, r = jt(s, n, e), a = jt(n, o, e), c = jt(o, t, e), l = jt(r, a, e), h = jt(a, c, e);
  return jt(l, h, e);
}
const dc = function(s, t) {
  return {
    x(e) {
      return s + s + t - e;
    },
    setWidth(e) {
      t = e;
    },
    textAlign(e) {
      return e === "center" ? e : e === "right" ? "left" : "right";
    },
    xPlus(e, i) {
      return e - i;
    },
    leftForLtr(e, i) {
      return e - i;
    }
  };
}, uc = function() {
  return {
    x(s) {
      return s;
    },
    setWidth(s) {
    },
    textAlign(s) {
      return s;
    },
    xPlus(s, t) {
      return s + t;
    },
    leftForLtr(s, t) {
      return s;
    }
  };
};
function re(s, t, e) {
  return s ? dc(t, e) : uc();
}
function $o(s, t) {
  let e, i;
  (t === "ltr" || t === "rtl") && (e = s.canvas.style, i = [
    e.getPropertyValue("direction"),
    e.getPropertyPriority("direction")
  ], e.setProperty("direction", t, "important"), s.prevTextDirection = i);
}
function jo(s, t) {
  t !== void 0 && (delete s.prevTextDirection, s.canvas.style.setProperty("direction", t[0], t[1]));
}
function Yo(s) {
  return s === "angle" ? {
    between: Le,
    compare: fa,
    normalize: et
  } : {
    between: Ct,
    compare: (t, e) => t - e,
    normalize: (t) => t
  };
}
function rs({ start: s, end: t, count: e, loop: i, style: n }) {
  return {
    start: s % e,
    end: t % e,
    loop: i && (t - s + 1) % e === 0,
    style: n
  };
}
function fc(s, t, e) {
  const { property: i, start: n, end: o } = e, { between: r, normalize: a } = Yo(i), c = t.length;
  let { start: l, end: h, loop: d } = s, u, f;
  if (d) {
    for (l += c, h += c, u = 0, f = c; u < f && r(a(t[l % c][i]), n, o); ++u)
      l--, h--;
    l %= c, h %= c;
  }
  return h < l && (h += c), {
    start: l,
    end: h,
    loop: d,
    style: s.style
  };
}
function Xo(s, t, e) {
  if (!e)
    return [
      s
    ];
  const { property: i, start: n, end: o } = e, r = t.length, { compare: a, between: c, normalize: l } = Yo(i), { start: h, end: d, loop: u, style: f } = fc(s, t, e), g = [];
  let p = !1, m = null, y, b, x;
  const w = () => c(n, x, y) && a(n, x) !== 0, v = () => a(o, y) === 0 || c(o, x, y), M = () => p || w(), _ = () => !p || v();
  for (let C = h, A = h; C <= d; ++C)
    b = t[C % r], !b.skip && (y = l(b[i]), y !== x && (p = c(y, n, o), m === null && M() && (m = a(y, n) === 0 ? C : A), m !== null && _() && (g.push(rs({
      start: m,
      end: C,
      loop: u,
      count: r,
      style: f
    })), m = null), A = C, x = y));
  return m !== null && g.push(rs({
    start: m,
    end: d,
    loop: u,
    count: r,
    style: f
  })), g;
}
function Uo(s, t) {
  const e = [], i = s.segments;
  for (let n = 0; n < i.length; n++) {
    const o = Xo(i[n], s.points, t);
    o.length && e.push(...o);
  }
  return e;
}
function gc(s, t, e, i) {
  let n = 0, o = t - 1;
  if (e && !i)
    for (; n < t && !s[n].skip; )
      n++;
  for (; n < t && s[n].skip; )
    n++;
  for (n %= t, e && (o += n); o > n && s[o % t].skip; )
    o--;
  return o %= t, {
    start: n,
    end: o
  };
}
function pc(s, t, e, i) {
  const n = s.length, o = [];
  let r = t, a = s[t], c;
  for (c = t + 1; c <= e; ++c) {
    const l = s[c % n];
    l.skip || l.stop ? a.skip || (i = !1, o.push({
      start: t % n,
      end: (c - 1) % n,
      loop: i
    }), t = r = l.stop ? c : null) : (r = c, a.skip && (t = c)), a = l;
  }
  return r !== null && o.push({
    start: t % n,
    end: r % n,
    loop: i
  }), o;
}
function mc(s, t) {
  const e = s.points, i = s.options.spanGaps, n = e.length;
  if (!n)
    return [];
  const o = !!s._loop, { start: r, end: a } = gc(e, n, o, i);
  if (i === !0)
    return as(s, [
      {
        start: r,
        end: a,
        loop: o
      }
    ], e, t);
  const c = a < r ? a + n : a, l = !!s._fullLoop && r === 0 && a === n - 1;
  return as(s, pc(e, r, c, l), e, t);
}
function as(s, t, e, i) {
  return !i || !i.setContext || !e ? t : yc(s, t, e, i);
}
function yc(s, t, e, i) {
  const n = s._chart.getContext(), o = cs(s.options), { _datasetIndex: r, options: { spanGaps: a } } = s, c = e.length, l = [];
  let h = o, d = t[0].start, u = d;
  function f(g, p, m, y) {
    const b = a ? -1 : 1;
    if (g !== p) {
      for (g += c; e[g % c].skip; )
        g -= b;
      for (; e[p % c].skip; )
        p += b;
      g % c !== p % c && (l.push({
        start: g % c,
        end: p % c,
        loop: m,
        style: y
      }), h = y, d = p % c);
    }
  }
  for (const g of t) {
    d = a ? d : g.start;
    let p = e[d % c], m;
    for (u = d + 1; u <= g.end; u++) {
      const y = e[u % c];
      m = cs(i.setContext(Lt(n, {
        type: "segment",
        p0: p,
        p1: y,
        p0DataIndex: (u - 1) % c,
        p1DataIndex: u % c,
        datasetIndex: r
      }))), bc(m, h) && f(d, u - 1, g.loop, h), p = y, h = m;
    }
    d < u - 1 && f(d, u - 1, g.loop, h);
  }
  return l;
}
function cs(s) {
  return {
    backgroundColor: s.backgroundColor,
    borderCapStyle: s.borderCapStyle,
    borderDash: s.borderDash,
    borderDashOffset: s.borderDashOffset,
    borderJoinStyle: s.borderJoinStyle,
    borderWidth: s.borderWidth,
    borderColor: s.borderColor
  };
}
function bc(s, t) {
  if (!t)
    return !1;
  const e = [], i = function(n, o) {
    return Tn(o) ? (e.includes(o) || e.push(o), e.indexOf(o)) : o;
  };
  return JSON.stringify(s, i) !== JSON.stringify(t, i);
}
function Je(s, t, e) {
  return s.options.clip ? s[e] : t[e];
}
function xc(s, t) {
  const { xScale: e, yScale: i } = s;
  return e && i ? {
    left: Je(e, t, "left"),
    right: Je(e, t, "right"),
    top: Je(i, t, "top"),
    bottom: Je(i, t, "bottom")
  } : t;
}
function qo(s, t) {
  const e = t._clip;
  if (e.disabled)
    return !1;
  const i = xc(t, s.chartArea);
  return {
    left: e.left === !1 ? 0 : i.left - (e.left === !0 ? 0 : e.left),
    right: e.right === !1 ? s.width : i.right + (e.right === !0 ? 0 : e.right),
    top: e.top === !1 ? 0 : i.top - (e.top === !0 ? 0 : e.top),
    bottom: e.bottom === !1 ? s.height : i.bottom + (e.bottom === !0 ? 0 : e.bottom)
  };
}
/*!
 * Chart.js v4.5.0
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */
class wc {
  constructor() {
    this._request = null, this._charts = /* @__PURE__ */ new Map(), this._running = !1, this._lastDate = void 0;
  }
  _notify(t, e, i, n) {
    const o = e.listeners[n], r = e.duration;
    o.forEach((a) => a({
      chart: t,
      initial: e.initial,
      numSteps: r,
      currentStep: Math.min(i - e.start, r)
    }));
  }
  _refresh() {
    this._request || (this._running = !0, this._request = Do.call(window, () => {
      this._update(), this._request = null, this._running && this._refresh();
    }));
  }
  _update(t = Date.now()) {
    let e = 0;
    this._charts.forEach((i, n) => {
      if (!i.running || !i.items.length)
        return;
      const o = i.items;
      let r = o.length - 1, a = !1, c;
      for (; r >= 0; --r)
        c = o[r], c._active ? (c._total > i.duration && (i.duration = c._total), c.tick(t), a = !0) : (o[r] = o[o.length - 1], o.pop());
      a && (n.draw(), this._notify(n, i, t, "progress")), o.length || (i.running = !1, this._notify(n, i, t, "complete"), i.initial = !1), e += o.length;
    }), this._lastDate = t, e === 0 && (this._running = !1);
  }
  _getAnims(t) {
    const e = this._charts;
    let i = e.get(t);
    return i || (i = {
      running: !1,
      initial: !0,
      items: [],
      listeners: {
        complete: [],
        progress: []
      }
    }, e.set(t, i)), i;
  }
  listen(t, e, i) {
    this._getAnims(t).listeners[e].push(i);
  }
  add(t, e) {
    !e || !e.length || this._getAnims(t).items.push(...e);
  }
  has(t) {
    return this._getAnims(t).items.length > 0;
  }
  start(t) {
    const e = this._charts.get(t);
    e && (e.running = !0, e.start = Date.now(), e.duration = e.items.reduce((i, n) => Math.max(i, n._duration), 0), this._refresh());
  }
  running(t) {
    if (!this._running)
      return !1;
    const e = this._charts.get(t);
    return !(!e || !e.running || !e.items.length);
  }
  stop(t) {
    const e = this._charts.get(t);
    if (!e || !e.items.length)
      return;
    const i = e.items;
    let n = i.length - 1;
    for (; n >= 0; --n)
      i[n].cancel();
    e.items = [], this._notify(t, e, Date.now(), "complete");
  }
  remove(t) {
    return this._charts.delete(t);
  }
}
var Mt = /* @__PURE__ */ new wc();
const ls = "transparent", vc = {
  boolean(s, t, e) {
    return e > 0.5 ? t : s;
  },
  color(s, t, e) {
    const i = Zn(s || ls), n = i.valid && Zn(t || ls);
    return n && n.valid ? n.mix(i, e).hexString() : t;
  },
  number(s, t, e) {
    return s + (t - s) * e;
  }
};
class Mc {
  constructor(t, e, i, n) {
    const o = e[i];
    n = ve([
      t.to,
      n,
      o,
      t.from
    ]);
    const r = ve([
      t.from,
      o,
      n
    ]);
    this._active = !0, this._fn = t.fn || vc[t.type || typeof r], this._easing = De[t.easing] || De.linear, this._start = Math.floor(Date.now() + (t.delay || 0)), this._duration = this._total = Math.floor(t.duration), this._loop = !!t.loop, this._target = e, this._prop = i, this._from = r, this._to = n, this._promises = void 0;
  }
  active() {
    return this._active;
  }
  update(t, e, i) {
    if (this._active) {
      this._notify(!1);
      const n = this._target[this._prop], o = i - this._start, r = this._duration - o;
      this._start = i, this._duration = Math.floor(Math.max(r, t.duration)), this._total += o, this._loop = !!t.loop, this._to = ve([
        t.to,
        e,
        n,
        t.from
      ]), this._from = ve([
        t.from,
        n,
        e
      ]);
    }
  }
  cancel() {
    this._active && (this.tick(Date.now()), this._active = !1, this._notify(!1));
  }
  tick(t) {
    const e = t - this._start, i = this._duration, n = this._prop, o = this._from, r = this._loop, a = this._to;
    let c;
    if (this._active = o !== a && (r || e < i), !this._active) {
      this._target[n] = a, this._notify(!0);
      return;
    }
    if (e < 0) {
      this._target[n] = o;
      return;
    }
    c = e / i % 2, c = r && c > 1 ? 2 - c : c, c = this._easing(Math.min(1, Math.max(0, c))), this._target[n] = this._fn(o, a, c);
  }
  wait() {
    const t = this._promises || (this._promises = []);
    return new Promise((e, i) => {
      t.push({
        res: e,
        rej: i
      });
    });
  }
  _notify(t) {
    const e = t ? "res" : "rej", i = this._promises || [];
    for (let n = 0; n < i.length; n++)
      i[n][e]();
  }
}
class Go {
  constructor(t, e) {
    this._chart = t, this._properties = /* @__PURE__ */ new Map(), this.configure(e);
  }
  configure(t) {
    if (!I(t))
      return;
    const e = Object.keys($.animation), i = this._properties;
    Object.getOwnPropertyNames(t).forEach((n) => {
      const o = t[n];
      if (!I(o))
        return;
      const r = {};
      for (const a of e)
        r[a] = o[a];
      (V(o.properties) && o.properties || [
        n
      ]).forEach((a) => {
        (a === n || !i.has(a)) && i.set(a, r);
      });
    });
  }
  _animateOptions(t, e) {
    const i = e.options, n = _c(t, i);
    if (!n)
      return [];
    const o = this._createAnimations(n, i);
    return i.$shared && Sc(t.options.$animations, i).then(() => {
      t.options = i;
    }, () => {
    }), o;
  }
  _createAnimations(t, e) {
    const i = this._properties, n = [], o = t.$animations || (t.$animations = {}), r = Object.keys(e), a = Date.now();
    let c;
    for (c = r.length - 1; c >= 0; --c) {
      const l = r[c];
      if (l.charAt(0) === "$")
        continue;
      if (l === "options") {
        n.push(...this._animateOptions(t, e));
        continue;
      }
      const h = e[l];
      let d = o[l];
      const u = i.get(l);
      if (d)
        if (u && d.active()) {
          d.update(u, h, a);
          continue;
        } else
          d.cancel();
      if (!u || !u.duration) {
        t[l] = h;
        continue;
      }
      o[l] = d = new Mc(u, t, l, h), n.push(d);
    }
    return n;
  }
  update(t, e) {
    if (this._properties.size === 0) {
      Object.assign(t, e);
      return;
    }
    const i = this._createAnimations(t, e);
    if (i.length)
      return Mt.add(this._chart, i), !0;
  }
}
function Sc(s, t) {
  const e = [], i = Object.keys(t);
  for (let n = 0; n < i.length; n++) {
    const o = s[i[n]];
    o && o.active() && e.push(o.wait());
  }
  return Promise.all(e);
}
function _c(s, t) {
  if (!t)
    return;
  let e = s.options;
  if (!e) {
    s.options = t;
    return;
  }
  return e.$shared && (s.options = e = Object.assign({}, e, {
    $shared: !1,
    $animations: {}
  })), e;
}
function hs(s, t) {
  const e = s && s.options || {}, i = e.reverse, n = e.min === void 0 ? t : 0, o = e.max === void 0 ? t : 0;
  return {
    start: i ? o : n,
    end: i ? n : o
  };
}
function Cc(s, t, e) {
  if (e === !1)
    return !1;
  const i = hs(s, e), n = hs(t, e);
  return {
    top: n.end,
    right: i.end,
    bottom: n.start,
    left: i.start
  };
}
function Ac(s) {
  let t, e, i, n;
  return I(s) ? (t = s.top, e = s.right, i = s.bottom, n = s.left) : t = e = i = n = s, {
    top: t,
    right: e,
    bottom: i,
    left: n,
    disabled: s === !1
  };
}
function Ko(s, t) {
  const e = [], i = s._getSortedDatasetMetas(t);
  let n, o;
  for (n = 0, o = i.length; n < o; ++n)
    e.push(i[n].index);
  return e;
}
function ds(s, t, e, i = {}) {
  const n = s.keys, o = i.mode === "single";
  let r, a, c, l;
  if (t === null)
    return;
  let h = !1;
  for (r = 0, a = n.length; r < a; ++r) {
    if (c = +n[r], c === e) {
      if (h = !0, i.all)
        continue;
      break;
    }
    l = s.values[c], Y(l) && (o || t === 0 || wt(t) === wt(l)) && (t += l);
  }
  return !h && !i.all ? 0 : t;
}
function Pc(s, t) {
  const { iScale: e, vScale: i } = t, n = e.axis === "x" ? "x" : "y", o = i.axis === "x" ? "x" : "y", r = Object.keys(s), a = new Array(r.length);
  let c, l, h;
  for (c = 0, l = r.length; c < l; ++c)
    h = r[c], a[c] = {
      [n]: h,
      [o]: s[h]
    };
  return a;
}
function Vi(s, t) {
  const e = s && s.options.stacked;
  return e || e === void 0 && t.stack !== void 0;
}
function Tc(s, t, e) {
  return `${s.id}.${t.id}.${e.stack || e.type}`;
}
function kc(s) {
  const { min: t, max: e, minDefined: i, maxDefined: n } = s.getUserBounds();
  return {
    min: i ? t : Number.NEGATIVE_INFINITY,
    max: n ? e : Number.POSITIVE_INFINITY
  };
}
function Dc(s, t, e) {
  const i = s[t] || (s[t] = {});
  return i[e] || (i[e] = {});
}
function us(s, t, e, i) {
  for (const n of t.getMatchingVisibleMetas(i).reverse()) {
    const o = s[n.index];
    if (e && o > 0 || !e && o < 0)
      return n.index;
  }
  return null;
}
function fs(s, t) {
  const { chart: e, _cachedMeta: i } = s, n = e._stacks || (e._stacks = {}), { iScale: o, vScale: r, index: a } = i, c = o.axis, l = r.axis, h = Tc(o, r, i), d = t.length;
  let u;
  for (let f = 0; f < d; ++f) {
    const g = t[f], { [c]: p, [l]: m } = g, y = g._stacks || (g._stacks = {});
    u = y[l] = Dc(n, h, p), u[a] = m, u._top = us(u, r, !0, i.type), u._bottom = us(u, r, !1, i.type);
    const b = u._visualValues || (u._visualValues = {});
    b[a] = m;
  }
}
function Wi(s, t) {
  const e = s.scales;
  return Object.keys(e).filter((i) => e[i].axis === t).shift();
}
function Ic(s, t) {
  return Lt(s, {
    active: !1,
    dataset: void 0,
    datasetIndex: t,
    index: t,
    mode: "default",
    type: "dataset"
  });
}
function Ec(s, t, e) {
  return Lt(s, {
    active: !1,
    dataIndex: t,
    parsed: void 0,
    raw: void 0,
    element: e,
    index: t,
    mode: "default",
    type: "data"
  });
}
function ge(s, t) {
  const e = s.controller.index, i = s.vScale && s.vScale.axis;
  if (i) {
    t = t || s._parsed;
    for (const n of t) {
      const o = n._stacks;
      if (!o || o[i] === void 0 || o[i][e] === void 0)
        return;
      delete o[i][e], o[i]._visualValues !== void 0 && o[i]._visualValues[e] !== void 0 && delete o[i]._visualValues[e];
    }
  }
}
const Hi = (s) => s === "reset" || s === "none", gs = (s, t) => t ? s : Object.assign({}, s), Oc = (s, t, e) => s && !t.hidden && t._stacked && {
  keys: Ko(e, !0),
  values: null
};
class pt {
  constructor(t, e) {
    this.chart = t, this._ctx = t.ctx, this.index = e, this._cachedDataOpts = {}, this._cachedMeta = this.getMeta(), this._type = this._cachedMeta.type, this.options = void 0, this._parsing = !1, this._data = void 0, this._objectData = void 0, this._sharedOptions = void 0, this._drawStart = void 0, this._drawCount = void 0, this.enableOptionSharing = !1, this.supportsDecimation = !1, this.$context = void 0, this._syncList = [], this.datasetElementType = new.target.datasetElementType, this.dataElementType = new.target.dataElementType, this.initialize();
  }
  initialize() {
    const t = this._cachedMeta;
    this.configure(), this.linkScales(), t._stacked = Vi(t.vScale, t), this.addElements(), this.options.fill && !this.chart.isPluginEnabled("filler") && console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options");
  }
  updateIndex(t) {
    this.index !== t && ge(this._cachedMeta), this.index = t;
  }
  linkScales() {
    const t = this.chart, e = this._cachedMeta, i = this.getDataset(), n = (d, u, f, g) => d === "x" ? u : d === "r" ? g : f, o = e.xAxisID = P(i.xAxisID, Wi(t, "x")), r = e.yAxisID = P(i.yAxisID, Wi(t, "y")), a = e.rAxisID = P(i.rAxisID, Wi(t, "r")), c = e.indexAxis, l = e.iAxisID = n(c, o, r, a), h = e.vAxisID = n(c, r, o, a);
    e.xScale = this.getScaleForId(o), e.yScale = this.getScaleForId(r), e.rScale = this.getScaleForId(a), e.iScale = this.getScaleForId(l), e.vScale = this.getScaleForId(h);
  }
  getDataset() {
    return this.chart.data.datasets[this.index];
  }
  getMeta() {
    return this.chart.getDatasetMeta(this.index);
  }
  getScaleForId(t) {
    return this.chart.scales[t];
  }
  _getOtherScale(t) {
    const e = this._cachedMeta;
    return t === e.iScale ? e.vScale : e.iScale;
  }
  reset() {
    this._update("reset");
  }
  _destroy() {
    const t = this._cachedMeta;
    this._data && Kn(this._data, this), t._stacked && ge(t);
  }
  _dataCheck() {
    const t = this.getDataset(), e = t.data || (t.data = []), i = this._data;
    if (I(e)) {
      const n = this._cachedMeta;
      this._data = Pc(e, n);
    } else if (i !== e) {
      if (i) {
        Kn(i, this);
        const n = this._cachedMeta;
        ge(n), n._parsed = [];
      }
      e && Object.isExtensible(e) && ya(e, this), this._syncList = [], this._data = e;
    }
  }
  addElements() {
    const t = this._cachedMeta;
    this._dataCheck(), this.datasetElementType && (t.dataset = new this.datasetElementType());
  }
  buildOrUpdateElements(t) {
    const e = this._cachedMeta, i = this.getDataset();
    let n = !1;
    this._dataCheck();
    const o = e._stacked;
    e._stacked = Vi(e.vScale, e), e.stack !== i.stack && (n = !0, ge(e), e.stack = i.stack), this._resyncElements(t), (n || o !== e._stacked) && (fs(this, e._parsed), e._stacked = Vi(e.vScale, e));
  }
  configure() {
    const t = this.chart.config, e = t.datasetScopeKeys(this._type), i = t.getOptionScopes(this.getDataset(), e, !0);
    this.options = t.createResolver(i, this.getContext()), this._parsing = this.options.parsing, this._cachedDataOpts = {};
  }
  parse(t, e) {
    const { _cachedMeta: i, _data: n } = this, { iScale: o, _stacked: r } = i, a = o.axis;
    let c = t === 0 && e === n.length ? !0 : i._sorted, l = t > 0 && i._parsed[t - 1], h, d, u;
    if (this._parsing === !1)
      i._parsed = n, i._sorted = !0, u = n;
    else {
      V(n[t]) ? u = this.parseArrayData(i, n, t, e) : I(n[t]) ? u = this.parseObjectData(i, n, t, e) : u = this.parsePrimitiveData(i, n, t, e);
      const f = () => d[a] === null || l && d[a] < l[a];
      for (h = 0; h < e; ++h)
        i._parsed[h + t] = d = u[h], c && (f() && (c = !1), l = d);
      i._sorted = c;
    }
    r && fs(this, u);
  }
  parsePrimitiveData(t, e, i, n) {
    const { iScale: o, vScale: r } = t, a = o.axis, c = r.axis, l = o.getLabels(), h = o === r, d = new Array(n);
    let u, f, g;
    for (u = 0, f = n; u < f; ++u)
      g = u + i, d[u] = {
        [a]: h || o.parse(l[g], g),
        [c]: r.parse(e[g], g)
      };
    return d;
  }
  parseArrayData(t, e, i, n) {
    const { xScale: o, yScale: r } = t, a = new Array(n);
    let c, l, h, d;
    for (c = 0, l = n; c < l; ++c)
      h = c + i, d = e[h], a[c] = {
        x: o.parse(d[0], h),
        y: r.parse(d[1], h)
      };
    return a;
  }
  parseObjectData(t, e, i, n) {
    const { xScale: o, yScale: r } = t, { xAxisKey: a = "x", yAxisKey: c = "y" } = this._parsing, l = new Array(n);
    let h, d, u, f;
    for (h = 0, d = n; h < d; ++h)
      u = h + i, f = e[u], l[h] = {
        x: o.parse(Rt(f, a), u),
        y: r.parse(Rt(f, c), u)
      };
    return l;
  }
  getParsed(t) {
    return this._cachedMeta._parsed[t];
  }
  getDataElement(t) {
    return this._cachedMeta.data[t];
  }
  applyStack(t, e, i) {
    const n = this.chart, o = this._cachedMeta, r = e[t.axis], a = {
      keys: Ko(n, !0),
      values: e._stacks[t.axis]._visualValues
    };
    return ds(a, r, o.index, {
      mode: i
    });
  }
  updateRangeFromParsed(t, e, i, n) {
    const o = i[e.axis];
    let r = o === null ? NaN : o;
    const a = n && i._stacks[e.axis];
    n && a && (n.values = a, r = ds(n, o, this._cachedMeta.index)), t.min = Math.min(t.min, r), t.max = Math.max(t.max, r);
  }
  getMinMax(t, e) {
    const i = this._cachedMeta, n = i._parsed, o = i._sorted && t === i.iScale, r = n.length, a = this._getOtherScale(t), c = Oc(e, i, this.chart), l = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    }, { min: h, max: d } = kc(a);
    let u, f;
    function g() {
      f = n[u];
      const p = f[a.axis];
      return !Y(f[t.axis]) || h > p || d < p;
    }
    for (u = 0; u < r && !(!g() && (this.updateRangeFromParsed(l, t, f, c), o)); ++u)
      ;
    if (o) {
      for (u = r - 1; u >= 0; --u)
        if (!g()) {
          this.updateRangeFromParsed(l, t, f, c);
          break;
        }
    }
    return l;
  }
  getAllParsedValues(t) {
    const e = this._cachedMeta._parsed, i = [];
    let n, o, r;
    for (n = 0, o = e.length; n < o; ++n)
      r = e[n][t.axis], Y(r) && i.push(r);
    return i;
  }
  getMaxOverflow() {
    return !1;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, i = e.iScale, n = e.vScale, o = this.getParsed(t);
    return {
      label: i ? "" + i.getLabelForValue(o[i.axis]) : "",
      value: n ? "" + n.getLabelForValue(o[n.axis]) : ""
    };
  }
  _update(t) {
    const e = this._cachedMeta;
    this.update(t || "default"), e._clip = Ac(P(this.options.clip, Cc(e.xScale, e.yScale, this.getMaxOverflow())));
  }
  update(t) {
  }
  draw() {
    const t = this._ctx, e = this.chart, i = this._cachedMeta, n = i.data || [], o = e.chartArea, r = [], a = this._drawStart || 0, c = this._drawCount || n.length - a, l = this.options.drawActiveElementsOnTop;
    let h;
    for (i.dataset && i.dataset.draw(t, o, a, c), h = a; h < a + c; ++h) {
      const d = n[h];
      d.hidden || (d.active && l ? r.push(d) : d.draw(t, o));
    }
    for (h = 0; h < r.length; ++h)
      r[h].draw(t, o);
  }
  getStyle(t, e) {
    const i = e ? "active" : "default";
    return t === void 0 && this._cachedMeta.dataset ? this.resolveDatasetElementOptions(i) : this.resolveDataElementOptions(t || 0, i);
  }
  getContext(t, e, i) {
    const n = this.getDataset();
    let o;
    if (t >= 0 && t < this._cachedMeta.data.length) {
      const r = this._cachedMeta.data[t];
      o = r.$context || (r.$context = Ec(this.getContext(), t, r)), o.parsed = this.getParsed(t), o.raw = n.data[t], o.index = o.dataIndex = t;
    } else
      o = this.$context || (this.$context = Ic(this.chart.getContext(), this.index)), o.dataset = n, o.index = o.datasetIndex = this.index;
    return o.active = !!e, o.mode = i, o;
  }
  resolveDatasetElementOptions(t) {
    return this._resolveElementOptions(this.datasetElementType.id, t);
  }
  resolveDataElementOptions(t, e) {
    return this._resolveElementOptions(this.dataElementType.id, e, t);
  }
  _resolveElementOptions(t, e = "default", i) {
    const n = e === "active", o = this._cachedDataOpts, r = t + "-" + e, a = o[r], c = this.enableOptionSharing && Fe(i);
    if (a)
      return gs(a, c);
    const l = this.chart.config, h = l.datasetElementScopeKeys(this._type, t), d = n ? [
      `${t}Hover`,
      "hover",
      t,
      ""
    ] : [
      t,
      ""
    ], u = l.getOptionScopes(this.getDataset(), h), f = Object.keys($.elements[t]), g = () => this.getContext(i, n, e), p = l.resolveNamedOptions(u, f, g, d);
    return p.$shared && (p.$shared = c, o[r] = Object.freeze(gs(p, c))), p;
  }
  _resolveAnimations(t, e, i) {
    const n = this.chart, o = this._cachedDataOpts, r = `animation-${e}`, a = o[r];
    if (a)
      return a;
    let c;
    if (n.options.animation !== !1) {
      const h = this.chart.config, d = h.datasetAnimationScopeKeys(this._type, e), u = h.getOptionScopes(this.getDataset(), d);
      c = h.createResolver(u, this.getContext(t, i, e));
    }
    const l = new Go(n, c && c.animations);
    return c && c._cacheable && (o[r] = Object.freeze(l)), l;
  }
  getSharedOptions(t) {
    if (t.$shared)
      return this._sharedOptions || (this._sharedOptions = Object.assign({}, t));
  }
  includeOptions(t, e) {
    return !e || Hi(t) || this.chart._animationsDisabled;
  }
  _getSharedOptions(t, e) {
    const i = this.resolveDataElementOptions(t, e), n = this._sharedOptions, o = this.getSharedOptions(i), r = this.includeOptions(e, o) || o !== n;
    return this.updateSharedOptions(o, e, i), {
      sharedOptions: o,
      includeOptions: r
    };
  }
  updateElement(t, e, i, n) {
    Hi(n) ? Object.assign(t, i) : this._resolveAnimations(e, n).update(t, i);
  }
  updateSharedOptions(t, e, i) {
    t && !Hi(e) && this._resolveAnimations(void 0, e).update(t, i);
  }
  _setStyle(t, e, i, n) {
    t.active = n;
    const o = this.getStyle(e, n);
    this._resolveAnimations(e, i, n).update(t, {
      options: !n && this.getSharedOptions(o) || o
    });
  }
  removeHoverStyle(t, e, i) {
    this._setStyle(t, i, "active", !1);
  }
  setHoverStyle(t, e, i) {
    this._setStyle(t, i, "active", !0);
  }
  _removeDatasetHoverStyle() {
    const t = this._cachedMeta.dataset;
    t && this._setStyle(t, void 0, "active", !1);
  }
  _setDatasetHoverStyle() {
    const t = this._cachedMeta.dataset;
    t && this._setStyle(t, void 0, "active", !0);
  }
  _resyncElements(t) {
    const e = this._data, i = this._cachedMeta.data;
    for (const [a, c, l] of this._syncList)
      this[a](c, l);
    this._syncList = [];
    const n = i.length, o = e.length, r = Math.min(o, n);
    r && this.parse(0, r), o > n ? this._insertElements(n, o - n, t) : o < n && this._removeElements(o, n - o);
  }
  _insertElements(t, e, i = !0) {
    const n = this._cachedMeta, o = n.data, r = t + e;
    let a;
    const c = (l) => {
      for (l.length += e, a = l.length - 1; a >= r; a--)
        l[a] = l[a - e];
    };
    for (c(o), a = t; a < r; ++a)
      o[a] = new this.dataElementType();
    this._parsing && c(n._parsed), this.parse(t, e), i && this.updateElements(o, t, e, "reset");
  }
  updateElements(t, e, i, n) {
  }
  _removeElements(t, e) {
    const i = this._cachedMeta;
    if (this._parsing) {
      const n = i._parsed.splice(t, e);
      i._stacked && ge(i, n);
    }
    i.data.splice(t, e);
  }
  _sync(t) {
    if (this._parsing)
      this._syncList.push(t);
    else {
      const [e, i, n] = t;
      this[e](i, n);
    }
    this.chart._dataChanges.push([
      this.index,
      ...t
    ]);
  }
  _onDataPush() {
    const t = arguments.length;
    this._sync([
      "_insertElements",
      this.getDataset().data.length - t,
      t
    ]);
  }
  _onDataPop() {
    this._sync([
      "_removeElements",
      this._cachedMeta.data.length - 1,
      1
    ]);
  }
  _onDataShift() {
    this._sync([
      "_removeElements",
      0,
      1
    ]);
  }
  _onDataSplice(t, e) {
    e && this._sync([
      "_removeElements",
      t,
      e
    ]);
    const i = arguments.length - 2;
    i && this._sync([
      "_insertElements",
      t,
      i
    ]);
  }
  _onDataUnshift() {
    this._sync([
      "_insertElements",
      0,
      arguments.length
    ]);
  }
}
S(pt, "defaults", {}), S(pt, "datasetElementType", null), S(pt, "dataElementType", null);
function Rc(s, t) {
  if (!s._cache.$bar) {
    const e = s.getMatchingVisibleMetas(t);
    let i = [];
    for (let n = 0, o = e.length; n < o; n++)
      i = i.concat(e[n].controller.getAllParsedValues(s));
    s._cache.$bar = ko(i.sort((n, o) => n - o));
  }
  return s._cache.$bar;
}
function Fc(s) {
  const t = s.iScale, e = Rc(t, s.type);
  let i = t._length, n, o, r, a;
  const c = () => {
    r === 32767 || r === -32768 || (Fe(a) && (i = Math.min(i, Math.abs(r - a) || i)), a = r);
  };
  for (n = 0, o = e.length; n < o; ++n)
    r = t.getPixelForValue(e[n]), c();
  for (a = void 0, n = 0, o = t.ticks.length; n < o; ++n)
    r = t.getPixelForTick(n), c();
  return i;
}
function Lc(s, t, e, i) {
  const n = e.barThickness;
  let o, r;
  return D(n) ? (o = t.min * e.categoryPercentage, r = e.barPercentage) : (o = n * i, r = 1), {
    chunk: o / i,
    ratio: r,
    start: t.pixels[s] - o / 2
  };
}
function zc(s, t, e, i) {
  const n = t.pixels, o = n[s];
  let r = s > 0 ? n[s - 1] : null, a = s < n.length - 1 ? n[s + 1] : null;
  const c = e.categoryPercentage;
  r === null && (r = o - (a === null ? t.end - t.start : a - o)), a === null && (a = o + o - r);
  const l = o - (o - Math.min(r, a)) / 2 * c;
  return {
    chunk: Math.abs(a - r) / 2 * c / i,
    ratio: e.barPercentage,
    start: l
  };
}
function Nc(s, t, e, i) {
  const n = e.parse(s[0], i), o = e.parse(s[1], i), r = Math.min(n, o), a = Math.max(n, o);
  let c = r, l = a;
  Math.abs(r) > Math.abs(a) && (c = a, l = r), t[e.axis] = l, t._custom = {
    barStart: c,
    barEnd: l,
    start: n,
    end: o,
    min: r,
    max: a
  };
}
function Qo(s, t, e, i) {
  return V(s) ? Nc(s, t, e, i) : t[e.axis] = e.parse(s, i), t;
}
function ps(s, t, e, i) {
  const n = s.iScale, o = s.vScale, r = n.getLabels(), a = n === o, c = [];
  let l, h, d, u;
  for (l = e, h = e + i; l < h; ++l)
    u = t[l], d = {}, d[n.axis] = a || n.parse(r[l], l), c.push(Qo(u, d, o, l));
  return c;
}
function $i(s) {
  return s && s.barStart !== void 0 && s.barEnd !== void 0;
}
function Bc(s, t, e) {
  return s !== 0 ? wt(s) : (t.isHorizontal() ? 1 : -1) * (t.min >= e ? 1 : -1);
}
function Vc(s) {
  let t, e, i, n, o;
  return s.horizontal ? (t = s.base > s.x, e = "left", i = "right") : (t = s.base < s.y, e = "bottom", i = "top"), t ? (n = "end", o = "start") : (n = "start", o = "end"), {
    start: e,
    end: i,
    reverse: t,
    top: n,
    bottom: o
  };
}
function Wc(s, t, e, i) {
  let n = t.borderSkipped;
  const o = {};
  if (!n) {
    s.borderSkipped = o;
    return;
  }
  if (n === !0) {
    s.borderSkipped = {
      top: !0,
      right: !0,
      bottom: !0,
      left: !0
    };
    return;
  }
  const { start: r, end: a, reverse: c, top: l, bottom: h } = Vc(s);
  n === "middle" && e && (s.enableBorderRadius = !0, (e._top || 0) === i ? n = l : (e._bottom || 0) === i ? n = h : (o[ms(h, r, a, c)] = !0, n = l)), o[ms(n, r, a, c)] = !0, s.borderSkipped = o;
}
function ms(s, t, e, i) {
  return i ? (s = Hc(s, t, e), s = ys(s, e, t)) : s = ys(s, t, e), s;
}
function Hc(s, t, e) {
  return s === t ? e : s === e ? t : s;
}
function ys(s, t, e) {
  return s === "start" ? t : s === "end" ? e : s;
}
function $c(s, { inflateAmount: t }, e) {
  s.inflateAmount = t === "auto" ? e === 1 ? 0.33 : 0 : t;
}
class ci extends pt {
  parsePrimitiveData(t, e, i, n) {
    return ps(t, e, i, n);
  }
  parseArrayData(t, e, i, n) {
    return ps(t, e, i, n);
  }
  parseObjectData(t, e, i, n) {
    const { iScale: o, vScale: r } = t, { xAxisKey: a = "x", yAxisKey: c = "y" } = this._parsing, l = o.axis === "x" ? a : c, h = r.axis === "x" ? a : c, d = [];
    let u, f, g, p;
    for (u = i, f = i + n; u < f; ++u)
      p = e[u], g = {}, g[o.axis] = o.parse(Rt(p, l), u), d.push(Qo(Rt(p, h), g, r, u));
    return d;
  }
  updateRangeFromParsed(t, e, i, n) {
    super.updateRangeFromParsed(t, e, i, n);
    const o = i._custom;
    o && e === this._cachedMeta.vScale && (t.min = Math.min(t.min, o.min), t.max = Math.max(t.max, o.max));
  }
  getMaxOverflow() {
    return 0;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, { iScale: i, vScale: n } = e, o = this.getParsed(t), r = o._custom, a = $i(r) ? "[" + r.start + ", " + r.end + "]" : "" + n.getLabelForValue(o[n.axis]);
    return {
      label: "" + i.getLabelForValue(o[i.axis]),
      value: a
    };
  }
  initialize() {
    this.enableOptionSharing = !0, super.initialize();
    const t = this._cachedMeta;
    t.stack = this.getDataset().stack;
  }
  update(t) {
    const e = this._cachedMeta;
    this.updateElements(e.data, 0, e.data.length, t);
  }
  updateElements(t, e, i, n) {
    const o = n === "reset", { index: r, _cachedMeta: { vScale: a } } = this, c = a.getBasePixel(), l = a.isHorizontal(), h = this._getRuler(), { sharedOptions: d, includeOptions: u } = this._getSharedOptions(e, n);
    for (let f = e; f < e + i; f++) {
      const g = this.getParsed(f), p = o || D(g[a.axis]) ? {
        base: c,
        head: c
      } : this._calculateBarValuePixels(f), m = this._calculateBarIndexPixels(f, h), y = (g._stacks || {})[a.axis], b = {
        horizontal: l,
        base: p.base,
        enableBorderRadius: !y || $i(g._custom) || r === y._top || r === y._bottom,
        x: l ? p.head : m.center,
        y: l ? m.center : p.head,
        height: l ? m.size : Math.abs(p.size),
        width: l ? Math.abs(p.size) : m.size
      };
      u && (b.options = d || this.resolveDataElementOptions(f, t[f].active ? "active" : n));
      const x = b.options || t[f].options;
      Wc(b, x, y, r), $c(b, x, h.ratio), this.updateElement(t[f], f, b, n);
    }
  }
  _getStacks(t, e) {
    const { iScale: i } = this._cachedMeta, n = i.getMatchingVisibleMetas(this._type).filter((h) => h.controller.options.grouped), o = i.options.stacked, r = [], a = this._cachedMeta.controller.getParsed(e), c = a && a[i.axis], l = (h) => {
      const d = h._parsed.find((f) => f[i.axis] === c), u = d && d[h.vScale.axis];
      if (D(u) || isNaN(u))
        return !0;
    };
    for (const h of n)
      if (!(e !== void 0 && l(h)) && ((o === !1 || r.indexOf(h.stack) === -1 || o === void 0 && h.stack === void 0) && r.push(h.stack), h.index === t))
        break;
    return r.length || r.push(void 0), r;
  }
  _getStackCount(t) {
    return this._getStacks(void 0, t).length;
  }
  _getAxisCount() {
    return this._getAxis().length;
  }
  getFirstScaleIdForIndexAxis() {
    const t = this.chart.scales, e = this.chart.options.indexAxis;
    return Object.keys(t).filter((i) => t[i].axis === e).shift();
  }
  _getAxis() {
    const t = {}, e = this.getFirstScaleIdForIndexAxis();
    for (const i of this.chart.data.datasets)
      t[P(this.chart.options.indexAxis === "x" ? i.xAxisID : i.yAxisID, e)] = !0;
    return Object.keys(t);
  }
  _getStackIndex(t, e, i) {
    const n = this._getStacks(t, i), o = e !== void 0 ? n.indexOf(e) : -1;
    return o === -1 ? n.length - 1 : o;
  }
  _getRuler() {
    const t = this.options, e = this._cachedMeta, i = e.iScale, n = [];
    let o, r;
    for (o = 0, r = e.data.length; o < r; ++o)
      n.push(i.getPixelForValue(this.getParsed(o)[i.axis], o));
    const a = t.barThickness;
    return {
      min: a || Fc(e),
      pixels: n,
      start: i._startPixel,
      end: i._endPixel,
      stackCount: this._getStackCount(),
      scale: i,
      grouped: t.grouped,
      ratio: a ? 1 : t.categoryPercentage * t.barPercentage
    };
  }
  _calculateBarValuePixels(t) {
    const { _cachedMeta: { vScale: e, _stacked: i, index: n }, options: { base: o, minBarLength: r } } = this, a = o || 0, c = this.getParsed(t), l = c._custom, h = $i(l);
    let d = c[e.axis], u = 0, f = i ? this.applyStack(e, c, i) : d, g, p;
    f !== d && (u = f - d, f = d), h && (d = l.barStart, f = l.barEnd - l.barStart, d !== 0 && wt(d) !== wt(l.barEnd) && (u = 0), u += d);
    const m = !D(o) && !h ? o : u;
    let y = e.getPixelForValue(m);
    if (this.chart.getDataVisibility(t) ? g = e.getPixelForValue(u + f) : g = y, p = g - y, Math.abs(p) < r) {
      p = Bc(p, e, a) * r, d === a && (y -= p / 2);
      const b = e.getPixelForDecimal(0), x = e.getPixelForDecimal(1), w = Math.min(b, x), v = Math.max(b, x);
      y = Math.max(Math.min(y, v), w), g = y + p, i && !h && (c._stacks[e.axis]._visualValues[n] = e.getValueForPixel(g) - e.getValueForPixel(y));
    }
    if (y === e.getPixelForValue(a)) {
      const b = wt(p) * e.getLineWidthForValue(a) / 2;
      y += b, p -= b;
    }
    return {
      size: p,
      base: y,
      head: g,
      center: g + p / 2
    };
  }
  _calculateBarIndexPixels(t, e) {
    const i = e.scale, n = this.options, o = n.skipNull, r = P(n.maxBarThickness, 1 / 0);
    let a, c;
    const l = this._getAxisCount();
    if (e.grouped) {
      const h = o ? this._getStackCount(t) : e.stackCount, d = n.barThickness === "flex" ? zc(t, e, n, h * l) : Lc(t, e, n, h * l), u = this.chart.options.indexAxis === "x" ? this.getDataset().xAxisID : this.getDataset().yAxisID, f = this._getAxis().indexOf(P(u, this.getFirstScaleIdForIndexAxis())), g = this._getStackIndex(this.index, this._cachedMeta.stack, o ? t : void 0) + f;
      a = d.start + d.chunk * g + d.chunk / 2, c = Math.min(r, d.chunk * d.ratio);
    } else
      a = i.getPixelForValue(this.getParsed(t)[i.axis], t), c = Math.min(r, e.min * e.ratio);
    return {
      base: a - c / 2,
      head: a + c / 2,
      center: a,
      size: c
    };
  }
  draw() {
    const t = this._cachedMeta, e = t.vScale, i = t.data, n = i.length;
    let o = 0;
    for (; o < n; ++o)
      this.getParsed(o)[e.axis] !== null && !i[o].hidden && i[o].draw(this._ctx);
  }
}
S(ci, "id", "bar"), S(ci, "defaults", {
  datasetElementType: !1,
  dataElementType: "bar",
  categoryPercentage: 0.8,
  barPercentage: 0.9,
  grouped: !0,
  animations: {
    numbers: {
      type: "number",
      properties: [
        "x",
        "y",
        "base",
        "width",
        "height"
      ]
    }
  }
}), S(ci, "overrides", {
  scales: {
    _index_: {
      type: "category",
      offset: !0,
      grid: {
        offset: !0
      }
    },
    _value_: {
      type: "linear",
      beginAtZero: !0
    }
  }
});
class li extends pt {
  initialize() {
    this.enableOptionSharing = !0, super.initialize();
  }
  parsePrimitiveData(t, e, i, n) {
    const o = super.parsePrimitiveData(t, e, i, n);
    for (let r = 0; r < o.length; r++)
      o[r]._custom = this.resolveDataElementOptions(r + i).radius;
    return o;
  }
  parseArrayData(t, e, i, n) {
    const o = super.parseArrayData(t, e, i, n);
    for (let r = 0; r < o.length; r++) {
      const a = e[i + r];
      o[r]._custom = P(a[2], this.resolveDataElementOptions(r + i).radius);
    }
    return o;
  }
  parseObjectData(t, e, i, n) {
    const o = super.parseObjectData(t, e, i, n);
    for (let r = 0; r < o.length; r++) {
      const a = e[i + r];
      o[r]._custom = P(a && a.r && +a.r, this.resolveDataElementOptions(r + i).radius);
    }
    return o;
  }
  getMaxOverflow() {
    const t = this._cachedMeta.data;
    let e = 0;
    for (let i = t.length - 1; i >= 0; --i)
      e = Math.max(e, t[i].size(this.resolveDataElementOptions(i)) / 2);
    return e > 0 && e;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, i = this.chart.data.labels || [], { xScale: n, yScale: o } = e, r = this.getParsed(t), a = n.getLabelForValue(r.x), c = o.getLabelForValue(r.y), l = r._custom;
    return {
      label: i[t] || "",
      value: "(" + a + ", " + c + (l ? ", " + l : "") + ")"
    };
  }
  update(t) {
    const e = this._cachedMeta.data;
    this.updateElements(e, 0, e.length, t);
  }
  updateElements(t, e, i, n) {
    const o = n === "reset", { iScale: r, vScale: a } = this._cachedMeta, { sharedOptions: c, includeOptions: l } = this._getSharedOptions(e, n), h = r.axis, d = a.axis;
    for (let u = e; u < e + i; u++) {
      const f = t[u], g = !o && this.getParsed(u), p = {}, m = p[h] = o ? r.getPixelForDecimal(0.5) : r.getPixelForValue(g[h]), y = p[d] = o ? a.getBasePixel() : a.getPixelForValue(g[d]);
      p.skip = isNaN(m) || isNaN(y), l && (p.options = c || this.resolveDataElementOptions(u, f.active ? "active" : n), o && (p.options.radius = 0)), this.updateElement(f, u, p, n);
    }
  }
  resolveDataElementOptions(t, e) {
    const i = this.getParsed(t);
    let n = super.resolveDataElementOptions(t, e);
    n.$shared && (n = Object.assign({}, n, {
      $shared: !1
    }));
    const o = n.radius;
    return e !== "active" && (n.radius = 0), n.radius += P(i && i._custom, o), n;
  }
}
S(li, "id", "bubble"), S(li, "defaults", {
  datasetElementType: !1,
  dataElementType: "point",
  animations: {
    numbers: {
      type: "number",
      properties: [
        "x",
        "y",
        "borderWidth",
        "radius"
      ]
    }
  }
}), S(li, "overrides", {
  scales: {
    x: {
      type: "linear"
    },
    y: {
      type: "linear"
    }
  }
});
function jc(s, t, e) {
  let i = 1, n = 1, o = 0, r = 0;
  if (t < W) {
    const a = s, c = a + t, l = Math.cos(a), h = Math.sin(a), d = Math.cos(c), u = Math.sin(c), f = (x, w, v) => Le(x, a, c, !0) ? 1 : Math.max(w, w * e, v, v * e), g = (x, w, v) => Le(x, a, c, !0) ? -1 : Math.min(w, w * e, v, v * e), p = f(0, l, d), m = f(q, h, u), y = g(F, l, d), b = g(F + q, h, u);
    i = (p - y) / 2, n = (m - b) / 2, o = -(p + y) / 2, r = -(m + b) / 2;
  }
  return {
    ratioX: i,
    ratioY: n,
    offsetX: o,
    offsetY: r
  };
}
class Yt extends pt {
  constructor(t, e) {
    super(t, e), this.enableOptionSharing = !0, this.innerRadius = void 0, this.outerRadius = void 0, this.offsetX = void 0, this.offsetY = void 0;
  }
  linkScales() {
  }
  parse(t, e) {
    const i = this.getDataset().data, n = this._cachedMeta;
    if (this._parsing === !1)
      n._parsed = i;
    else {
      let o = (c) => +i[c];
      if (I(i[t])) {
        const { key: c = "value" } = this._parsing;
        o = (l) => +Rt(i[l], c);
      }
      let r, a;
      for (r = t, a = t + e; r < a; ++r)
        n._parsed[r] = o(r);
    }
  }
  _getRotation() {
    return gt(this.options.rotation - 90);
  }
  _getCircumference() {
    return gt(this.options.circumference);
  }
  _getRotationExtents() {
    let t = W, e = -W;
    for (let i = 0; i < this.chart.data.datasets.length; ++i)
      if (this.chart.isDatasetVisible(i) && this.chart.getDatasetMeta(i).type === this._type) {
        const n = this.chart.getDatasetMeta(i).controller, o = n._getRotation(), r = n._getCircumference();
        t = Math.min(t, o), e = Math.max(e, o + r);
      }
    return {
      rotation: t,
      circumference: e - t
    };
  }
  update(t) {
    const e = this.chart, { chartArea: i } = e, n = this._cachedMeta, o = n.data, r = this.getMaxBorderWidth() + this.getMaxOffset(o) + this.options.spacing, a = Math.max((Math.min(i.width, i.height) - r) / 2, 0), c = Math.min(ia(this.options.cutout, a), 1), l = this._getRingWeight(this.index), { circumference: h, rotation: d } = this._getRotationExtents(), { ratioX: u, ratioY: f, offsetX: g, offsetY: p } = jc(d, h, c), m = (i.width - r) / u, y = (i.height - r) / f, b = Math.max(Math.min(m, y) / 2, 0), x = _o(this.options.radius, b), w = Math.max(x * c, 0), v = (x - w) / this._getVisibleDatasetWeightTotal();
    this.offsetX = g * x, this.offsetY = p * x, n.total = this.calculateTotal(), this.outerRadius = x - v * this._getRingWeightOffset(this.index), this.innerRadius = Math.max(this.outerRadius - v * l, 0), this.updateElements(o, 0, o.length, t);
  }
  _circumference(t, e) {
    const i = this.options, n = this._cachedMeta, o = this._getCircumference();
    return e && i.animation.animateRotate || !this.chart.getDataVisibility(t) || n._parsed[t] === null || n.data[t].hidden ? 0 : this.calculateCircumference(n._parsed[t] * o / W);
  }
  updateElements(t, e, i, n) {
    const o = n === "reset", r = this.chart, a = r.chartArea, l = r.options.animation, h = (a.left + a.right) / 2, d = (a.top + a.bottom) / 2, u = o && l.animateScale, f = u ? 0 : this.innerRadius, g = u ? 0 : this.outerRadius, { sharedOptions: p, includeOptions: m } = this._getSharedOptions(e, n);
    let y = this._getRotation(), b;
    for (b = 0; b < e; ++b)
      y += this._circumference(b, o);
    for (b = e; b < e + i; ++b) {
      const x = this._circumference(b, o), w = t[b], v = {
        x: h + this.offsetX,
        y: d + this.offsetY,
        startAngle: y,
        endAngle: y + x,
        circumference: x,
        outerRadius: g,
        innerRadius: f
      };
      m && (v.options = p || this.resolveDataElementOptions(b, w.active ? "active" : n)), y += x, this.updateElement(w, b, v, n);
    }
  }
  calculateTotal() {
    const t = this._cachedMeta, e = t.data;
    let i = 0, n;
    for (n = 0; n < e.length; n++) {
      const o = t._parsed[n];
      o !== null && !isNaN(o) && this.chart.getDataVisibility(n) && !e[n].hidden && (i += Math.abs(o));
    }
    return i;
  }
  calculateCircumference(t) {
    const e = this._cachedMeta.total;
    return e > 0 && !isNaN(t) ? W * (Math.abs(t) / e) : 0;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, i = this.chart, n = i.data.labels || [], o = He(e._parsed[t], i.options.locale);
    return {
      label: n[t] || "",
      value: o
    };
  }
  getMaxBorderWidth(t) {
    let e = 0;
    const i = this.chart;
    let n, o, r, a, c;
    if (!t) {
      for (n = 0, o = i.data.datasets.length; n < o; ++n)
        if (i.isDatasetVisible(n)) {
          r = i.getDatasetMeta(n), t = r.data, a = r.controller;
          break;
        }
    }
    if (!t)
      return 0;
    for (n = 0, o = t.length; n < o; ++n)
      c = a.resolveDataElementOptions(n), c.borderAlign !== "inner" && (e = Math.max(e, c.borderWidth || 0, c.hoverBorderWidth || 0));
    return e;
  }
  getMaxOffset(t) {
    let e = 0;
    for (let i = 0, n = t.length; i < n; ++i) {
      const o = this.resolveDataElementOptions(i);
      e = Math.max(e, o.offset || 0, o.hoverOffset || 0);
    }
    return e;
  }
  _getRingWeightOffset(t) {
    let e = 0;
    for (let i = 0; i < t; ++i)
      this.chart.isDatasetVisible(i) && (e += this._getRingWeight(i));
    return e;
  }
  _getRingWeight(t) {
    return Math.max(P(this.chart.data.datasets[t].weight, 1), 0);
  }
  _getVisibleDatasetWeightTotal() {
    return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
  }
}
S(Yt, "id", "doughnut"), S(Yt, "defaults", {
  datasetElementType: !1,
  dataElementType: "arc",
  animation: {
    animateRotate: !0,
    animateScale: !1
  },
  animations: {
    numbers: {
      type: "number",
      properties: [
        "circumference",
        "endAngle",
        "innerRadius",
        "outerRadius",
        "startAngle",
        "x",
        "y",
        "offset",
        "borderWidth",
        "spacing"
      ]
    }
  },
  cutout: "50%",
  rotation: 0,
  circumference: 360,
  radius: "100%",
  spacing: 0,
  indexAxis: "r"
}), S(Yt, "descriptors", {
  _scriptable: (t) => t !== "spacing",
  _indexable: (t) => t !== "spacing" && !t.startsWith("borderDash") && !t.startsWith("hoverBorderDash")
}), S(Yt, "overrides", {
  aspectRatio: 1,
  plugins: {
    legend: {
      labels: {
        generateLabels(t) {
          const e = t.data;
          if (e.labels.length && e.datasets.length) {
            const { labels: { pointStyle: i, color: n } } = t.legend.options;
            return e.labels.map((o, r) => {
              const c = t.getDatasetMeta(0).controller.getStyle(r);
              return {
                text: o,
                fillStyle: c.backgroundColor,
                strokeStyle: c.borderColor,
                fontColor: n,
                lineWidth: c.borderWidth,
                pointStyle: i,
                hidden: !t.getDataVisibility(r),
                index: r
              };
            });
          }
          return [];
        }
      },
      onClick(t, e, i) {
        i.chart.toggleDataVisibility(e.index), i.chart.update();
      }
    }
  }
});
class hi extends pt {
  initialize() {
    this.enableOptionSharing = !0, this.supportsDecimation = !0, super.initialize();
  }
  update(t) {
    const e = this._cachedMeta, { dataset: i, data: n = [], _dataset: o } = e, r = this.chart._animationsDisabled;
    let { start: a, count: c } = Eo(e, n, r);
    this._drawStart = a, this._drawCount = c, Oo(e) && (a = 0, c = n.length), i._chart = this.chart, i._datasetIndex = this.index, i._decimated = !!o._decimated, i.points = n;
    const l = this.resolveDatasetElementOptions(t);
    this.options.showLine || (l.borderWidth = 0), l.segment = this.options.segment, this.updateElement(i, void 0, {
      animated: !r,
      options: l
    }, t), this.updateElements(n, a, c, t);
  }
  updateElements(t, e, i, n) {
    const o = n === "reset", { iScale: r, vScale: a, _stacked: c, _dataset: l } = this._cachedMeta, { sharedOptions: h, includeOptions: d } = this._getSharedOptions(e, n), u = r.axis, f = a.axis, { spanGaps: g, segment: p } = this.options, m = ce(g) ? g : Number.POSITIVE_INFINITY, y = this.chart._animationsDisabled || o || n === "none", b = e + i, x = t.length;
    let w = e > 0 && this.getParsed(e - 1);
    for (let v = 0; v < x; ++v) {
      const M = t[v], _ = y ? M : {};
      if (v < e || v >= b) {
        _.skip = !0;
        continue;
      }
      const C = this.getParsed(v), A = D(C[f]), T = _[u] = r.getPixelForValue(C[u], v), k = _[f] = o || A ? a.getBasePixel() : a.getPixelForValue(c ? this.applyStack(a, C, c) : C[f], v);
      _.skip = isNaN(T) || isNaN(k) || A, _.stop = v > 0 && Math.abs(C[u] - w[u]) > m, p && (_.parsed = C, _.raw = l.data[v]), d && (_.options = h || this.resolveDataElementOptions(v, M.active ? "active" : n)), y || this.updateElement(M, v, _, n), w = C;
    }
  }
  getMaxOverflow() {
    const t = this._cachedMeta, e = t.dataset, i = e.options && e.options.borderWidth || 0, n = t.data || [];
    if (!n.length)
      return i;
    const o = n[0].size(this.resolveDataElementOptions(0)), r = n[n.length - 1].size(this.resolveDataElementOptions(n.length - 1));
    return Math.max(i, o, r) / 2;
  }
  draw() {
    const t = this._cachedMeta;
    t.dataset.updateControlPoints(this.chart.chartArea, t.iScale.axis), super.draw();
  }
}
S(hi, "id", "line"), S(hi, "defaults", {
  datasetElementType: "line",
  dataElementType: "point",
  showLine: !0,
  spanGaps: !1
}), S(hi, "overrides", {
  scales: {
    _index_: {
      type: "category"
    },
    _value_: {
      type: "linear"
    }
  }
});
class Ee extends pt {
  constructor(t, e) {
    super(t, e), this.innerRadius = void 0, this.outerRadius = void 0;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, i = this.chart, n = i.data.labels || [], o = He(e._parsed[t].r, i.options.locale);
    return {
      label: n[t] || "",
      value: o
    };
  }
  parseObjectData(t, e, i, n) {
    return Wo.bind(this)(t, e, i, n);
  }
  update(t) {
    const e = this._cachedMeta.data;
    this._updateRadius(), this.updateElements(e, 0, e.length, t);
  }
  getMinMax() {
    const t = this._cachedMeta, e = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    };
    return t.data.forEach((i, n) => {
      const o = this.getParsed(n).r;
      !isNaN(o) && this.chart.getDataVisibility(n) && (o < e.min && (e.min = o), o > e.max && (e.max = o));
    }), e;
  }
  _updateRadius() {
    const t = this.chart, e = t.chartArea, i = t.options, n = Math.min(e.right - e.left, e.bottom - e.top), o = Math.max(n / 2, 0), r = Math.max(i.cutoutPercentage ? o / 100 * i.cutoutPercentage : 1, 0), a = (o - r) / t.getVisibleDatasetCount();
    this.outerRadius = o - a * this.index, this.innerRadius = this.outerRadius - a;
  }
  updateElements(t, e, i, n) {
    const o = n === "reset", r = this.chart, c = r.options.animation, l = this._cachedMeta.rScale, h = l.xCenter, d = l.yCenter, u = l.getIndexAngle(0) - 0.5 * F;
    let f = u, g;
    const p = 360 / this.countVisibleElements();
    for (g = 0; g < e; ++g)
      f += this._computeAngle(g, n, p);
    for (g = e; g < e + i; g++) {
      const m = t[g];
      let y = f, b = f + this._computeAngle(g, n, p), x = r.getDataVisibility(g) ? l.getDistanceFromCenterForValue(this.getParsed(g).r) : 0;
      f = b, o && (c.animateScale && (x = 0), c.animateRotate && (y = b = u));
      const w = {
        x: h,
        y: d,
        innerRadius: 0,
        outerRadius: x,
        startAngle: y,
        endAngle: b,
        options: this.resolveDataElementOptions(g, m.active ? "active" : n)
      };
      this.updateElement(m, g, w, n);
    }
  }
  countVisibleElements() {
    const t = this._cachedMeta;
    let e = 0;
    return t.data.forEach((i, n) => {
      !isNaN(this.getParsed(n).r) && this.chart.getDataVisibility(n) && e++;
    }), e;
  }
  _computeAngle(t, e, i) {
    return this.chart.getDataVisibility(t) ? gt(this.resolveDataElementOptions(t, e).angle || i) : 0;
  }
}
S(Ee, "id", "polarArea"), S(Ee, "defaults", {
  dataElementType: "arc",
  animation: {
    animateRotate: !0,
    animateScale: !0
  },
  animations: {
    numbers: {
      type: "number",
      properties: [
        "x",
        "y",
        "startAngle",
        "endAngle",
        "innerRadius",
        "outerRadius"
      ]
    }
  },
  indexAxis: "r",
  startAngle: 0
}), S(Ee, "overrides", {
  aspectRatio: 1,
  plugins: {
    legend: {
      labels: {
        generateLabels(t) {
          const e = t.data;
          if (e.labels.length && e.datasets.length) {
            const { labels: { pointStyle: i, color: n } } = t.legend.options;
            return e.labels.map((o, r) => {
              const c = t.getDatasetMeta(0).controller.getStyle(r);
              return {
                text: o,
                fillStyle: c.backgroundColor,
                strokeStyle: c.borderColor,
                fontColor: n,
                lineWidth: c.borderWidth,
                pointStyle: i,
                hidden: !t.getDataVisibility(r),
                index: r
              };
            });
          }
          return [];
        }
      },
      onClick(t, e, i) {
        i.chart.toggleDataVisibility(e.index), i.chart.update();
      }
    }
  },
  scales: {
    r: {
      type: "radialLinear",
      angleLines: {
        display: !1
      },
      beginAtZero: !0,
      grid: {
        circular: !0
      },
      pointLabels: {
        display: !1
      },
      startAngle: 0
    }
  }
});
class rn extends Yt {
}
S(rn, "id", "pie"), S(rn, "defaults", {
  cutout: 0,
  rotation: 0,
  circumference: 360,
  radius: "100%"
});
class di extends pt {
  getLabelAndValue(t) {
    const e = this._cachedMeta.vScale, i = this.getParsed(t);
    return {
      label: e.getLabels()[t],
      value: "" + e.getLabelForValue(i[e.axis])
    };
  }
  parseObjectData(t, e, i, n) {
    return Wo.bind(this)(t, e, i, n);
  }
  update(t) {
    const e = this._cachedMeta, i = e.dataset, n = e.data || [], o = e.iScale.getLabels();
    if (i.points = n, t !== "resize") {
      const r = this.resolveDatasetElementOptions(t);
      this.options.showLine || (r.borderWidth = 0);
      const a = {
        _loop: !0,
        _fullLoop: o.length === n.length,
        options: r
      };
      this.updateElement(i, void 0, a, t);
    }
    this.updateElements(n, 0, n.length, t);
  }
  updateElements(t, e, i, n) {
    const o = this._cachedMeta.rScale, r = n === "reset";
    for (let a = e; a < e + i; a++) {
      const c = t[a], l = this.resolveDataElementOptions(a, c.active ? "active" : n), h = o.getPointPositionForValue(a, this.getParsed(a).r), d = r ? o.xCenter : h.x, u = r ? o.yCenter : h.y, f = {
        x: d,
        y: u,
        angle: h.angle,
        skip: isNaN(d) || isNaN(u),
        options: l
      };
      this.updateElement(c, a, f, n);
    }
  }
}
S(di, "id", "radar"), S(di, "defaults", {
  datasetElementType: "line",
  dataElementType: "point",
  indexAxis: "r",
  showLine: !0,
  elements: {
    line: {
      fill: "start"
    }
  }
}), S(di, "overrides", {
  aspectRatio: 1,
  scales: {
    r: {
      type: "radialLinear"
    }
  }
});
class ui extends pt {
  getLabelAndValue(t) {
    const e = this._cachedMeta, i = this.chart.data.labels || [], { xScale: n, yScale: o } = e, r = this.getParsed(t), a = n.getLabelForValue(r.x), c = o.getLabelForValue(r.y);
    return {
      label: i[t] || "",
      value: "(" + a + ", " + c + ")"
    };
  }
  update(t) {
    const e = this._cachedMeta, { data: i = [] } = e, n = this.chart._animationsDisabled;
    let { start: o, count: r } = Eo(e, i, n);
    if (this._drawStart = o, this._drawCount = r, Oo(e) && (o = 0, r = i.length), this.options.showLine) {
      this.datasetElementType || this.addElements();
      const { dataset: a, _dataset: c } = e;
      a._chart = this.chart, a._datasetIndex = this.index, a._decimated = !!c._decimated, a.points = i;
      const l = this.resolveDatasetElementOptions(t);
      l.segment = this.options.segment, this.updateElement(a, void 0, {
        animated: !n,
        options: l
      }, t);
    } else
      this.datasetElementType && (delete e.dataset, this.datasetElementType = !1);
    this.updateElements(i, o, r, t);
  }
  addElements() {
    const { showLine: t } = this.options;
    !this.datasetElementType && t && (this.datasetElementType = this.chart.registry.getElement("line")), super.addElements();
  }
  updateElements(t, e, i, n) {
    const o = n === "reset", { iScale: r, vScale: a, _stacked: c, _dataset: l } = this._cachedMeta, h = this.resolveDataElementOptions(e, n), d = this.getSharedOptions(h), u = this.includeOptions(n, d), f = r.axis, g = a.axis, { spanGaps: p, segment: m } = this.options, y = ce(p) ? p : Number.POSITIVE_INFINITY, b = this.chart._animationsDisabled || o || n === "none";
    let x = e > 0 && this.getParsed(e - 1);
    for (let w = e; w < e + i; ++w) {
      const v = t[w], M = this.getParsed(w), _ = b ? v : {}, C = D(M[g]), A = _[f] = r.getPixelForValue(M[f], w), T = _[g] = o || C ? a.getBasePixel() : a.getPixelForValue(c ? this.applyStack(a, M, c) : M[g], w);
      _.skip = isNaN(A) || isNaN(T) || C, _.stop = w > 0 && Math.abs(M[f] - x[f]) > y, m && (_.parsed = M, _.raw = l.data[w]), u && (_.options = d || this.resolveDataElementOptions(w, v.active ? "active" : n)), b || this.updateElement(v, w, _, n), x = M;
    }
    this.updateSharedOptions(d, n, h);
  }
  getMaxOverflow() {
    const t = this._cachedMeta, e = t.data || [];
    if (!this.options.showLine) {
      let a = 0;
      for (let c = e.length - 1; c >= 0; --c)
        a = Math.max(a, e[c].size(this.resolveDataElementOptions(c)) / 2);
      return a > 0 && a;
    }
    const i = t.dataset, n = i.options && i.options.borderWidth || 0;
    if (!e.length)
      return n;
    const o = e[0].size(this.resolveDataElementOptions(0)), r = e[e.length - 1].size(this.resolveDataElementOptions(e.length - 1));
    return Math.max(n, o, r) / 2;
  }
}
S(ui, "id", "scatter"), S(ui, "defaults", {
  datasetElementType: !1,
  dataElementType: "point",
  showLine: !1,
  fill: !1
}), S(ui, "overrides", {
  interaction: {
    mode: "point"
  },
  scales: {
    x: {
      type: "linear"
    },
    y: {
      type: "linear"
    }
  }
});
var Yc = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BarController: ci,
  BubbleController: li,
  DoughnutController: Yt,
  LineController: hi,
  PieController: rn,
  PolarAreaController: Ee,
  RadarController: di,
  ScatterController: ui
});
function Wt() {
  throw new Error("This method is not implemented: Check that a complete date adapter is provided.");
}
class Fn {
  constructor(t) {
    S(this, "options");
    this.options = t || {};
  }
  /**
  * Override default date adapter methods.
  * Accepts type parameter to define options type.
  * @example
  * Chart._adapters._date.override<{myAdapterOption: string}>({
  *   init() {
  *     console.log(this.options.myAdapterOption);
  *   }
  * })
  */
  static override(t) {
    Object.assign(Fn.prototype, t);
  }
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  init() {
  }
  formats() {
    return Wt();
  }
  parse() {
    return Wt();
  }
  format() {
    return Wt();
  }
  add() {
    return Wt();
  }
  diff() {
    return Wt();
  }
  startOf() {
    return Wt();
  }
  endOf() {
    return Wt();
  }
}
var Xc = {
  _date: Fn
};
function Uc(s, t, e, i) {
  const { controller: n, data: o, _sorted: r } = s, a = n._cachedMeta.iScale, c = s.dataset && s.dataset.options ? s.dataset.options.spanGaps : null;
  if (a && t === a.axis && t !== "r" && r && o.length) {
    const l = a._reversePixels ? pa : At;
    if (i) {
      if (n._sharedOptions) {
        const h = o[0], d = typeof h.getRange == "function" && h.getRange(t);
        if (d) {
          const u = l(o, t, e - d), f = l(o, t, e + d);
          return {
            lo: u.lo,
            hi: f.hi
          };
        }
      }
    } else {
      const h = l(o, t, e);
      if (c) {
        const { vScale: d } = n._cachedMeta, { _parsed: u } = s, f = u.slice(0, h.lo + 1).reverse().findIndex((p) => !D(p[d.axis]));
        h.lo -= Math.max(0, f);
        const g = u.slice(h.hi).findIndex((p) => !D(p[d.axis]));
        h.hi += Math.max(0, g);
      }
      return h;
    }
  }
  return {
    lo: 0,
    hi: o.length - 1
  };
}
function $e(s, t, e, i, n) {
  const o = s.getSortedVisibleDatasetMetas(), r = e[t];
  for (let a = 0, c = o.length; a < c; ++a) {
    const { index: l, data: h } = o[a], { lo: d, hi: u } = Uc(o[a], t, r, n);
    for (let f = d; f <= u; ++f) {
      const g = h[f];
      g.skip || i(g, l, f);
    }
  }
}
function qc(s) {
  const t = s.indexOf("x") !== -1, e = s.indexOf("y") !== -1;
  return function(i, n) {
    const o = t ? Math.abs(i.x - n.x) : 0, r = e ? Math.abs(i.y - n.y) : 0;
    return Math.sqrt(Math.pow(o, 2) + Math.pow(r, 2));
  };
}
function ji(s, t, e, i, n) {
  const o = [];
  return !n && !s.isPointInArea(t) || $e(s, e, t, function(a, c, l) {
    !n && !Pt(a, s.chartArea, 0) || a.inRange(t.x, t.y, i) && o.push({
      element: a,
      datasetIndex: c,
      index: l
    });
  }, !0), o;
}
function Gc(s, t, e, i) {
  let n = [];
  function o(r, a, c) {
    const { startAngle: l, endAngle: h } = r.getProps([
      "startAngle",
      "endAngle"
    ], i), { angle: d } = Po(r, {
      x: t.x,
      y: t.y
    });
    Le(d, l, h) && n.push({
      element: r,
      datasetIndex: a,
      index: c
    });
  }
  return $e(s, e, t, o), n;
}
function Kc(s, t, e, i, n, o) {
  let r = [];
  const a = qc(e);
  let c = Number.POSITIVE_INFINITY;
  function l(h, d, u) {
    const f = h.inRange(t.x, t.y, n);
    if (i && !f)
      return;
    const g = h.getCenterPoint(n);
    if (!(!!o || s.isPointInArea(g)) && !f)
      return;
    const m = a(t, g);
    m < c ? (r = [
      {
        element: h,
        datasetIndex: d,
        index: u
      }
    ], c = m) : m === c && r.push({
      element: h,
      datasetIndex: d,
      index: u
    });
  }
  return $e(s, e, t, l), r;
}
function Yi(s, t, e, i, n, o) {
  return !o && !s.isPointInArea(t) ? [] : e === "r" && !i ? Gc(s, t, e, n) : Kc(s, t, e, i, n, o);
}
function bs(s, t, e, i, n) {
  const o = [], r = e === "x" ? "inXRange" : "inYRange";
  let a = !1;
  return $e(s, e, t, (c, l, h) => {
    c[r] && c[r](t[e], n) && (o.push({
      element: c,
      datasetIndex: l,
      index: h
    }), a = a || c.inRange(t.x, t.y, n));
  }), i && !a ? [] : o;
}
var Qc = {
  evaluateInteractionItems: $e,
  modes: {
    index(s, t, e, i) {
      const n = $t(t, s), o = e.axis || "x", r = e.includeInvisible || !1, a = e.intersect ? ji(s, n, o, i, r) : Yi(s, n, o, !1, i, r), c = [];
      return a.length ? (s.getSortedVisibleDatasetMetas().forEach((l) => {
        const h = a[0].index, d = l.data[h];
        d && !d.skip && c.push({
          element: d,
          datasetIndex: l.index,
          index: h
        });
      }), c) : [];
    },
    dataset(s, t, e, i) {
      const n = $t(t, s), o = e.axis || "xy", r = e.includeInvisible || !1;
      let a = e.intersect ? ji(s, n, o, i, r) : Yi(s, n, o, !1, i, r);
      if (a.length > 0) {
        const c = a[0].datasetIndex, l = s.getDatasetMeta(c).data;
        a = [];
        for (let h = 0; h < l.length; ++h)
          a.push({
            element: l[h],
            datasetIndex: c,
            index: h
          });
      }
      return a;
    },
    point(s, t, e, i) {
      const n = $t(t, s), o = e.axis || "xy", r = e.includeInvisible || !1;
      return ji(s, n, o, i, r);
    },
    nearest(s, t, e, i) {
      const n = $t(t, s), o = e.axis || "xy", r = e.includeInvisible || !1;
      return Yi(s, n, o, e.intersect, i, r);
    },
    x(s, t, e, i) {
      const n = $t(t, s);
      return bs(s, n, "x", e.intersect, i);
    },
    y(s, t, e, i) {
      const n = $t(t, s);
      return bs(s, n, "y", e.intersect, i);
    }
  }
};
const Jo = [
  "left",
  "top",
  "right",
  "bottom"
];
function pe(s, t) {
  return s.filter((e) => e.pos === t);
}
function xs(s, t) {
  return s.filter((e) => Jo.indexOf(e.pos) === -1 && e.box.axis === t);
}
function me(s, t) {
  return s.sort((e, i) => {
    const n = t ? i : e, o = t ? e : i;
    return n.weight === o.weight ? n.index - o.index : n.weight - o.weight;
  });
}
function Jc(s) {
  const t = [];
  let e, i, n, o, r, a;
  for (e = 0, i = (s || []).length; e < i; ++e)
    n = s[e], { position: o, options: { stack: r, stackWeight: a = 1 } } = n, t.push({
      index: e,
      box: n,
      pos: o,
      horizontal: n.isHorizontal(),
      weight: n.weight,
      stack: r && o + r,
      stackWeight: a
    });
  return t;
}
function Zc(s) {
  const t = {};
  for (const e of s) {
    const { stack: i, pos: n, stackWeight: o } = e;
    if (!i || !Jo.includes(n))
      continue;
    const r = t[i] || (t[i] = {
      count: 0,
      placed: 0,
      weight: 0,
      size: 0
    });
    r.count++, r.weight += o;
  }
  return t;
}
function tl(s, t) {
  const e = Zc(s), { vBoxMaxWidth: i, hBoxMaxHeight: n } = t;
  let o, r, a;
  for (o = 0, r = s.length; o < r; ++o) {
    a = s[o];
    const { fullSize: c } = a.box, l = e[a.stack], h = l && a.stackWeight / l.weight;
    a.horizontal ? (a.width = h ? h * i : c && t.availableWidth, a.height = n) : (a.width = i, a.height = h ? h * n : c && t.availableHeight);
  }
  return e;
}
function el(s) {
  const t = Jc(s), e = me(t.filter((l) => l.box.fullSize), !0), i = me(pe(t, "left"), !0), n = me(pe(t, "right")), o = me(pe(t, "top"), !0), r = me(pe(t, "bottom")), a = xs(t, "x"), c = xs(t, "y");
  return {
    fullSize: e,
    leftAndTop: i.concat(o),
    rightAndBottom: n.concat(c).concat(r).concat(a),
    chartArea: pe(t, "chartArea"),
    vertical: i.concat(n).concat(c),
    horizontal: o.concat(r).concat(a)
  };
}
function ws(s, t, e, i) {
  return Math.max(s[e], t[e]) + Math.max(s[i], t[i]);
}
function Zo(s, t) {
  s.top = Math.max(s.top, t.top), s.left = Math.max(s.left, t.left), s.bottom = Math.max(s.bottom, t.bottom), s.right = Math.max(s.right, t.right);
}
function il(s, t, e, i) {
  const { pos: n, box: o } = e, r = s.maxPadding;
  if (!I(n)) {
    e.size && (s[n] -= e.size);
    const d = i[e.stack] || {
      size: 0,
      count: 1
    };
    d.size = Math.max(d.size, e.horizontal ? o.height : o.width), e.size = d.size / d.count, s[n] += e.size;
  }
  o.getPadding && Zo(r, o.getPadding());
  const a = Math.max(0, t.outerWidth - ws(r, s, "left", "right")), c = Math.max(0, t.outerHeight - ws(r, s, "top", "bottom")), l = a !== s.w, h = c !== s.h;
  return s.w = a, s.h = c, e.horizontal ? {
    same: l,
    other: h
  } : {
    same: h,
    other: l
  };
}
function nl(s) {
  const t = s.maxPadding;
  function e(i) {
    const n = Math.max(t[i] - s[i], 0);
    return s[i] += n, n;
  }
  s.y += e("top"), s.x += e("left"), e("right"), e("bottom");
}
function sl(s, t) {
  const e = t.maxPadding;
  function i(n) {
    const o = {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0
    };
    return n.forEach((r) => {
      o[r] = Math.max(t[r], e[r]);
    }), o;
  }
  return i(s ? [
    "left",
    "right"
  ] : [
    "top",
    "bottom"
  ]);
}
function Me(s, t, e, i) {
  const n = [];
  let o, r, a, c, l, h;
  for (o = 0, r = s.length, l = 0; o < r; ++o) {
    a = s[o], c = a.box, c.update(a.width || t.w, a.height || t.h, sl(a.horizontal, t));
    const { same: d, other: u } = il(t, e, a, i);
    l |= d && n.length, h = h || u, c.fullSize || n.push(a);
  }
  return l && Me(n, t, e, i) || h;
}
function Ze(s, t, e, i, n) {
  s.top = e, s.left = t, s.right = t + i, s.bottom = e + n, s.width = i, s.height = n;
}
function vs(s, t, e, i) {
  const n = e.padding;
  let { x: o, y: r } = t;
  for (const a of s) {
    const c = a.box, l = i[a.stack] || {
      count: 1,
      placed: 0,
      weight: 1
    }, h = a.stackWeight / l.weight || 1;
    if (a.horizontal) {
      const d = t.w * h, u = l.size || c.height;
      Fe(l.start) && (r = l.start), c.fullSize ? Ze(c, n.left, r, e.outerWidth - n.right - n.left, u) : Ze(c, t.left + l.placed, r, d, u), l.start = r, l.placed += d, r = c.bottom;
    } else {
      const d = t.h * h, u = l.size || c.width;
      Fe(l.start) && (o = l.start), c.fullSize ? Ze(c, o, n.top, u, e.outerHeight - n.bottom - n.top) : Ze(c, o, t.top + l.placed, u, d), l.start = o, l.placed += d, o = c.right;
    }
  }
  t.x = o, t.y = r;
}
var it = {
  addBox(s, t) {
    s.boxes || (s.boxes = []), t.fullSize = t.fullSize || !1, t.position = t.position || "top", t.weight = t.weight || 0, t._layers = t._layers || function() {
      return [
        {
          z: 0,
          draw(e) {
            t.draw(e);
          }
        }
      ];
    }, s.boxes.push(t);
  },
  removeBox(s, t) {
    const e = s.boxes ? s.boxes.indexOf(t) : -1;
    e !== -1 && s.boxes.splice(e, 1);
  },
  configure(s, t, e) {
    t.fullSize = e.fullSize, t.position = e.position, t.weight = e.weight;
  },
  update(s, t, e, i) {
    if (!s)
      return;
    const n = nt(s.options.layout.padding), o = Math.max(t - n.width, 0), r = Math.max(e - n.height, 0), a = el(s.boxes), c = a.vertical, l = a.horizontal;
    z(s.boxes, (p) => {
      typeof p.beforeLayout == "function" && p.beforeLayout();
    });
    const h = c.reduce((p, m) => m.box.options && m.box.options.display === !1 ? p : p + 1, 0) || 1, d = Object.freeze({
      outerWidth: t,
      outerHeight: e,
      padding: n,
      availableWidth: o,
      availableHeight: r,
      vBoxMaxWidth: o / 2 / h,
      hBoxMaxHeight: r / 2
    }), u = Object.assign({}, n);
    Zo(u, nt(i));
    const f = Object.assign({
      maxPadding: u,
      w: o,
      h: r,
      x: n.left,
      y: n.top
    }, n), g = tl(c.concat(l), d);
    Me(a.fullSize, f, d, g), Me(c, f, d, g), Me(l, f, d, g) && Me(c, f, d, g), nl(f), vs(a.leftAndTop, f, d, g), f.x += f.w, f.y += f.h, vs(a.rightAndBottom, f, d, g), s.chartArea = {
      left: f.left,
      top: f.top,
      right: f.left + f.w,
      bottom: f.top + f.h,
      height: f.h,
      width: f.w
    }, z(a.chartArea, (p) => {
      const m = p.box;
      Object.assign(m, s.chartArea), m.update(f.w, f.h, {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0
      });
    });
  }
};
class tr {
  acquireContext(t, e) {
  }
  releaseContext(t) {
    return !1;
  }
  addEventListener(t, e, i) {
  }
  removeEventListener(t, e, i) {
  }
  getDevicePixelRatio() {
    return 1;
  }
  getMaximumSize(t, e, i, n) {
    return e = Math.max(0, e || t.width), i = i || t.height, {
      width: e,
      height: Math.max(0, n ? Math.floor(e / n) : i)
    };
  }
  isAttached(t) {
    return !0;
  }
  updateConfig(t) {
  }
}
class ol extends tr {
  acquireContext(t) {
    return t && t.getContext && t.getContext("2d") || null;
  }
  updateConfig(t) {
    t.options.animation = !1;
  }
}
const fi = "$chartjs", rl = {
  touchstart: "mousedown",
  touchmove: "mousemove",
  touchend: "mouseup",
  pointerenter: "mouseenter",
  pointerdown: "mousedown",
  pointermove: "mousemove",
  pointerup: "mouseup",
  pointerleave: "mouseout",
  pointerout: "mouseout"
}, Ms = (s) => s === null || s === "";
function al(s, t) {
  const e = s.style, i = s.getAttribute("height"), n = s.getAttribute("width");
  if (s[fi] = {
    initial: {
      height: i,
      width: n,
      style: {
        display: e.display,
        height: e.height,
        width: e.width
      }
    }
  }, e.display = e.display || "block", e.boxSizing = e.boxSizing || "border-box", Ms(n)) {
    const o = os(s, "width");
    o !== void 0 && (s.width = o);
  }
  if (Ms(i))
    if (s.style.height === "")
      s.height = s.width / (t || 2);
    else {
      const o = os(s, "height");
      o !== void 0 && (s.height = o);
    }
  return s;
}
const er = cc ? {
  passive: !0
} : !1;
function cl(s, t, e) {
  s && s.addEventListener(t, e, er);
}
function ll(s, t, e) {
  s && s.canvas && s.canvas.removeEventListener(t, e, er);
}
function hl(s, t) {
  const e = rl[s.type] || s.type, { x: i, y: n } = $t(s, t);
  return {
    type: e,
    chart: t,
    native: s,
    x: i !== void 0 ? i : null,
    y: n !== void 0 ? n : null
  };
}
function Si(s, t) {
  for (const e of s)
    if (e === t || e.contains(t))
      return !0;
}
function dl(s, t, e) {
  const i = s.canvas, n = new MutationObserver((o) => {
    let r = !1;
    for (const a of o)
      r = r || Si(a.addedNodes, i), r = r && !Si(a.removedNodes, i);
    r && e();
  });
  return n.observe(document, {
    childList: !0,
    subtree: !0
  }), n;
}
function ul(s, t, e) {
  const i = s.canvas, n = new MutationObserver((o) => {
    let r = !1;
    for (const a of o)
      r = r || Si(a.removedNodes, i), r = r && !Si(a.addedNodes, i);
    r && e();
  });
  return n.observe(document, {
    childList: !0,
    subtree: !0
  }), n;
}
const Ne = /* @__PURE__ */ new Map();
let Ss = 0;
function ir() {
  const s = window.devicePixelRatio;
  s !== Ss && (Ss = s, Ne.forEach((t, e) => {
    e.currentDevicePixelRatio !== s && t();
  }));
}
function fl(s, t) {
  Ne.size || window.addEventListener("resize", ir), Ne.set(s, t);
}
function gl(s) {
  Ne.delete(s), Ne.size || window.removeEventListener("resize", ir);
}
function pl(s, t, e) {
  const i = s.canvas, n = i && Rn(i);
  if (!n)
    return;
  const o = Io((a, c) => {
    const l = n.clientWidth;
    e(a, c), l < n.clientWidth && e();
  }, window), r = new ResizeObserver((a) => {
    const c = a[0], l = c.contentRect.width, h = c.contentRect.height;
    l === 0 && h === 0 || o(l, h);
  });
  return r.observe(n), fl(s, o), r;
}
function Xi(s, t, e) {
  e && e.disconnect(), t === "resize" && gl(s);
}
function ml(s, t, e) {
  const i = s.canvas, n = Io((o) => {
    s.ctx !== null && e(hl(o, s));
  }, s);
  return cl(i, t, n), n;
}
class yl extends tr {
  acquireContext(t, e) {
    const i = t && t.getContext && t.getContext("2d");
    return i && i.canvas === t ? (al(t, e), i) : null;
  }
  releaseContext(t) {
    const e = t.canvas;
    if (!e[fi])
      return !1;
    const i = e[fi].initial;
    [
      "height",
      "width"
    ].forEach((o) => {
      const r = i[o];
      D(r) ? e.removeAttribute(o) : e.setAttribute(o, r);
    });
    const n = i.style || {};
    return Object.keys(n).forEach((o) => {
      e.style[o] = n[o];
    }), e.width = e.width, delete e[fi], !0;
  }
  addEventListener(t, e, i) {
    this.removeEventListener(t, e);
    const n = t.$proxies || (t.$proxies = {}), r = {
      attach: dl,
      detach: ul,
      resize: pl
    }[e] || ml;
    n[e] = r(t, e, i);
  }
  removeEventListener(t, e) {
    const i = t.$proxies || (t.$proxies = {}), n = i[e];
    if (!n)
      return;
    ({
      attach: Xi,
      detach: Xi,
      resize: Xi
    }[e] || ll)(t, e, n), i[e] = void 0;
  }
  getDevicePixelRatio() {
    return window.devicePixelRatio;
  }
  getMaximumSize(t, e, i, n) {
    return ac(t, e, i, n);
  }
  isAttached(t) {
    const e = t && Rn(t);
    return !!(e && e.isConnected);
  }
}
function bl(s) {
  return !On() || typeof OffscreenCanvas < "u" && s instanceof OffscreenCanvas ? ol : yl;
}
class mt {
  constructor() {
    S(this, "x");
    S(this, "y");
    S(this, "active", !1);
    S(this, "options");
    S(this, "$animations");
  }
  tooltipPosition(t) {
    const { x: e, y: i } = this.getProps([
      "x",
      "y"
    ], t);
    return {
      x: e,
      y: i
    };
  }
  hasValue() {
    return ce(this.x) && ce(this.y);
  }
  getProps(t, e) {
    const i = this.$animations;
    if (!e || !i)
      return this;
    const n = {};
    return t.forEach((o) => {
      n[o] = i[o] && i[o].active() ? i[o]._to : this[o];
    }), n;
  }
}
S(mt, "defaults", {}), S(mt, "defaultRoutes");
function xl(s, t) {
  const e = s.options.ticks, i = wl(s), n = Math.min(e.maxTicksLimit || i, i), o = e.major.enabled ? Ml(t) : [], r = o.length, a = o[0], c = o[r - 1], l = [];
  if (r > n)
    return Sl(t, l, o, r / n), l;
  const h = vl(o, t, n);
  if (r > 0) {
    let d, u;
    const f = r > 1 ? Math.round((c - a) / (r - 1)) : null;
    for (ti(t, l, h, D(f) ? 0 : a - f, a), d = 0, u = r - 1; d < u; d++)
      ti(t, l, h, o[d], o[d + 1]);
    return ti(t, l, h, c, D(f) ? t.length : c + f), l;
  }
  return ti(t, l, h), l;
}
function wl(s) {
  const t = s.options.offset, e = s._tickSize(), i = s._length / e + (t ? 0 : 1), n = s._maxLength / e;
  return Math.floor(Math.min(i, n));
}
function vl(s, t, e) {
  const i = _l(s), n = t.length / e;
  if (!i)
    return Math.max(n, 1);
  const o = ha(i);
  for (let r = 0, a = o.length - 1; r < a; r++) {
    const c = o[r];
    if (c > n)
      return c;
  }
  return Math.max(n, 1);
}
function Ml(s) {
  const t = [];
  let e, i;
  for (e = 0, i = s.length; e < i; e++)
    s[e].major && t.push(e);
  return t;
}
function Sl(s, t, e, i) {
  let n = 0, o = e[0], r;
  for (i = Math.ceil(i), r = 0; r < s.length; r++)
    r === o && (t.push(s[r]), n++, o = e[n * i]);
}
function ti(s, t, e, i, n) {
  const o = P(i, 0), r = Math.min(P(n, s.length), s.length);
  let a = 0, c, l, h;
  for (e = Math.ceil(e), n && (c = n - i, e = c / Math.floor(c / e)), h = o; h < 0; )
    a++, h = Math.round(o + a * e);
  for (l = Math.max(o, 0); l < r; l++)
    l === h && (t.push(s[l]), a++, h = Math.round(o + a * e));
}
function _l(s) {
  const t = s.length;
  let e, i;
  if (t < 2)
    return !1;
  for (i = s[0], e = 1; e < t; ++e)
    if (s[e] - s[e - 1] !== i)
      return !1;
  return i;
}
const Cl = (s) => s === "left" ? "right" : s === "right" ? "left" : s, _s = (s, t, e) => t === "top" || t === "left" ? s[t] + e : s[t] - e, Cs = (s, t) => Math.min(t || s, s);
function As(s, t) {
  const e = [], i = s.length / t, n = s.length;
  let o = 0;
  for (; o < n; o += i)
    e.push(s[Math.floor(o)]);
  return e;
}
function Al(s, t, e) {
  const i = s.ticks.length, n = Math.min(t, i - 1), o = s._startPixel, r = s._endPixel, a = 1e-6;
  let c = s.getPixelForTick(n), l;
  if (!(e && (i === 1 ? l = Math.max(c - o, r - c) : t === 0 ? l = (s.getPixelForTick(1) - c) / 2 : l = (c - s.getPixelForTick(n - 1)) / 2, c += n < t ? l : -l, c < o - a || c > r + a)))
    return c;
}
function Pl(s, t) {
  z(s, (e) => {
    const i = e.gc, n = i.length / 2;
    let o;
    if (n > t) {
      for (o = 0; o < n; ++o)
        delete e.data[i[o]];
      i.splice(0, n);
    }
  });
}
function ye(s) {
  return s.drawTicks ? s.tickLength : 0;
}
function Ps(s, t) {
  if (!s.display)
    return 0;
  const e = G(s.font, t), i = nt(s.padding);
  return (V(s.text) ? s.text.length : 1) * e.lineHeight + i.height;
}
function Tl(s, t) {
  return Lt(s, {
    scale: t,
    type: "scale"
  });
}
function kl(s, t, e) {
  return Lt(s, {
    tick: e,
    index: t,
    type: "tick"
  });
}
function Dl(s, t, e) {
  let i = Pn(s);
  return (e && t !== "right" || !e && t === "right") && (i = Cl(i)), i;
}
function Il(s, t, e, i) {
  const { top: n, left: o, bottom: r, right: a, chart: c } = s, { chartArea: l, scales: h } = c;
  let d = 0, u, f, g;
  const p = r - n, m = a - o;
  if (s.isHorizontal()) {
    if (f = tt(i, o, a), I(e)) {
      const y = Object.keys(e)[0], b = e[y];
      g = h[y].getPixelForValue(b) + p - t;
    } else
      e === "center" ? g = (l.bottom + l.top) / 2 + p - t : g = _s(s, e, t);
    u = a - o;
  } else {
    if (I(e)) {
      const y = Object.keys(e)[0], b = e[y];
      f = h[y].getPixelForValue(b) - m + t;
    } else
      e === "center" ? f = (l.left + l.right) / 2 - m + t : f = _s(s, e, t);
    g = tt(i, r, n), d = e === "left" ? -q : q;
  }
  return {
    titleX: f,
    titleY: g,
    maxWidth: u,
    rotation: d
  };
}
class Kt extends mt {
  constructor(t) {
    super(), this.id = t.id, this.type = t.type, this.options = void 0, this.ctx = t.ctx, this.chart = t.chart, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.width = void 0, this.height = void 0, this._margins = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }, this.maxWidth = void 0, this.maxHeight = void 0, this.paddingTop = void 0, this.paddingBottom = void 0, this.paddingLeft = void 0, this.paddingRight = void 0, this.axis = void 0, this.labelRotation = void 0, this.min = void 0, this.max = void 0, this._range = void 0, this.ticks = [], this._gridLineItems = null, this._labelItems = null, this._labelSizes = null, this._length = 0, this._maxLength = 0, this._longestTextCache = {}, this._startPixel = void 0, this._endPixel = void 0, this._reversePixels = !1, this._userMax = void 0, this._userMin = void 0, this._suggestedMax = void 0, this._suggestedMin = void 0, this._ticksLength = 0, this._borderValue = 0, this._cache = {}, this._dataLimitsCached = !1, this.$context = void 0;
  }
  init(t) {
    this.options = t.setContext(this.getContext()), this.axis = t.axis, this._userMin = this.parse(t.min), this._userMax = this.parse(t.max), this._suggestedMin = this.parse(t.suggestedMin), this._suggestedMax = this.parse(t.suggestedMax);
  }
  parse(t, e) {
    return t;
  }
  getUserBounds() {
    let { _userMin: t, _userMax: e, _suggestedMin: i, _suggestedMax: n } = this;
    return t = lt(t, Number.POSITIVE_INFINITY), e = lt(e, Number.NEGATIVE_INFINITY), i = lt(i, Number.POSITIVE_INFINITY), n = lt(n, Number.NEGATIVE_INFINITY), {
      min: lt(t, i),
      max: lt(e, n),
      minDefined: Y(t),
      maxDefined: Y(e)
    };
  }
  getMinMax(t) {
    let { min: e, max: i, minDefined: n, maxDefined: o } = this.getUserBounds(), r;
    if (n && o)
      return {
        min: e,
        max: i
      };
    const a = this.getMatchingVisibleMetas();
    for (let c = 0, l = a.length; c < l; ++c)
      r = a[c].controller.getMinMax(this, t), n || (e = Math.min(e, r.min)), o || (i = Math.max(i, r.max));
    return e = o && e > i ? i : e, i = n && e > i ? e : i, {
      min: lt(e, lt(i, e)),
      max: lt(i, lt(e, i))
    };
  }
  getPadding() {
    return {
      left: this.paddingLeft || 0,
      top: this.paddingTop || 0,
      right: this.paddingRight || 0,
      bottom: this.paddingBottom || 0
    };
  }
  getTicks() {
    return this.ticks;
  }
  getLabels() {
    const t = this.chart.data;
    return this.options.labels || (this.isHorizontal() ? t.xLabels : t.yLabels) || t.labels || [];
  }
  getLabelItems(t = this.chart.chartArea) {
    return this._labelItems || (this._labelItems = this._computeLabelItems(t));
  }
  beforeLayout() {
    this._cache = {}, this._dataLimitsCached = !1;
  }
  beforeUpdate() {
    B(this.options.beforeUpdate, [
      this
    ]);
  }
  update(t, e, i) {
    const { beginAtZero: n, grace: o, ticks: r } = this.options, a = r.sampleSize;
    this.beforeUpdate(), this.maxWidth = t, this.maxHeight = e, this._margins = i = Object.assign({
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }, i), this.ticks = null, this._labelSizes = null, this._gridLineItems = null, this._labelItems = null, this.beforeSetDimensions(), this.setDimensions(), this.afterSetDimensions(), this._maxLength = this.isHorizontal() ? this.width + i.left + i.right : this.height + i.top + i.bottom, this._dataLimitsCached || (this.beforeDataLimits(), this.determineDataLimits(), this.afterDataLimits(), this._range = Ba(this, o, n), this._dataLimitsCached = !0), this.beforeBuildTicks(), this.ticks = this.buildTicks() || [], this.afterBuildTicks();
    const c = a < this.ticks.length;
    this._convertTicksToLabels(c ? As(this.ticks, a) : this.ticks), this.configure(), this.beforeCalculateLabelRotation(), this.calculateLabelRotation(), this.afterCalculateLabelRotation(), r.display && (r.autoSkip || r.source === "auto") && (this.ticks = xl(this, this.ticks), this._labelSizes = null, this.afterAutoSkip()), c && this._convertTicksToLabels(this.ticks), this.beforeFit(), this.fit(), this.afterFit(), this.afterUpdate();
  }
  configure() {
    let t = this.options.reverse, e, i;
    this.isHorizontal() ? (e = this.left, i = this.right) : (e = this.top, i = this.bottom, t = !t), this._startPixel = e, this._endPixel = i, this._reversePixels = t, this._length = i - e, this._alignToPixels = this.options.alignToPixels;
  }
  afterUpdate() {
    B(this.options.afterUpdate, [
      this
    ]);
  }
  beforeSetDimensions() {
    B(this.options.beforeSetDimensions, [
      this
    ]);
  }
  setDimensions() {
    this.isHorizontal() ? (this.width = this.maxWidth, this.left = 0, this.right = this.width) : (this.height = this.maxHeight, this.top = 0, this.bottom = this.height), this.paddingLeft = 0, this.paddingTop = 0, this.paddingRight = 0, this.paddingBottom = 0;
  }
  afterSetDimensions() {
    B(this.options.afterSetDimensions, [
      this
    ]);
  }
  _callHooks(t) {
    this.chart.notifyPlugins(t, this.getContext()), B(this.options[t], [
      this
    ]);
  }
  beforeDataLimits() {
    this._callHooks("beforeDataLimits");
  }
  determineDataLimits() {
  }
  afterDataLimits() {
    this._callHooks("afterDataLimits");
  }
  beforeBuildTicks() {
    this._callHooks("beforeBuildTicks");
  }
  buildTicks() {
    return [];
  }
  afterBuildTicks() {
    this._callHooks("afterBuildTicks");
  }
  beforeTickToLabelConversion() {
    B(this.options.beforeTickToLabelConversion, [
      this
    ]);
  }
  generateTickLabels(t) {
    const e = this.options.ticks;
    let i, n, o;
    for (i = 0, n = t.length; i < n; i++)
      o = t[i], o.label = B(e.callback, [
        o.value,
        i,
        t
      ], this);
  }
  afterTickToLabelConversion() {
    B(this.options.afterTickToLabelConversion, [
      this
    ]);
  }
  beforeCalculateLabelRotation() {
    B(this.options.beforeCalculateLabelRotation, [
      this
    ]);
  }
  calculateLabelRotation() {
    const t = this.options, e = t.ticks, i = Cs(this.ticks.length, t.ticks.maxTicksLimit), n = e.minRotation || 0, o = e.maxRotation;
    let r = n, a, c, l;
    if (!this._isVisible() || !e.display || n >= o || i <= 1 || !this.isHorizontal()) {
      this.labelRotation = n;
      return;
    }
    const h = this._getLabelSizes(), d = h.widest.width, u = h.highest.height, f = K(this.chart.width - d, 0, this.maxWidth);
    a = t.offset ? this.maxWidth / i : f / (i - 1), d + 6 > a && (a = f / (i - (t.offset ? 0.5 : 1)), c = this.maxHeight - ye(t.grid) - e.padding - Ps(t.title, this.chart.options.font), l = Math.sqrt(d * d + u * u), r = Cn(Math.min(Math.asin(K((h.highest.height + 6) / a, -1, 1)), Math.asin(K(c / l, -1, 1)) - Math.asin(K(u / l, -1, 1)))), r = Math.max(n, Math.min(o, r))), this.labelRotation = r;
  }
  afterCalculateLabelRotation() {
    B(this.options.afterCalculateLabelRotation, [
      this
    ]);
  }
  afterAutoSkip() {
  }
  beforeFit() {
    B(this.options.beforeFit, [
      this
    ]);
  }
  fit() {
    const t = {
      width: 0,
      height: 0
    }, { chart: e, options: { ticks: i, title: n, grid: o } } = this, r = this._isVisible(), a = this.isHorizontal();
    if (r) {
      const c = Ps(n, e.options.font);
      if (a ? (t.width = this.maxWidth, t.height = ye(o) + c) : (t.height = this.maxHeight, t.width = ye(o) + c), i.display && this.ticks.length) {
        const { first: l, last: h, widest: d, highest: u } = this._getLabelSizes(), f = i.padding * 2, g = gt(this.labelRotation), p = Math.cos(g), m = Math.sin(g);
        if (a) {
          const y = i.mirror ? 0 : m * d.width + p * u.height;
          t.height = Math.min(this.maxHeight, t.height + y + f);
        } else {
          const y = i.mirror ? 0 : p * d.width + m * u.height;
          t.width = Math.min(this.maxWidth, t.width + y + f);
        }
        this._calculatePadding(l, h, m, p);
      }
    }
    this._handleMargins(), a ? (this.width = this._length = e.width - this._margins.left - this._margins.right, this.height = t.height) : (this.width = t.width, this.height = this._length = e.height - this._margins.top - this._margins.bottom);
  }
  _calculatePadding(t, e, i, n) {
    const { ticks: { align: o, padding: r }, position: a } = this.options, c = this.labelRotation !== 0, l = a !== "top" && this.axis === "x";
    if (this.isHorizontal()) {
      const h = this.getPixelForTick(0) - this.left, d = this.right - this.getPixelForTick(this.ticks.length - 1);
      let u = 0, f = 0;
      c ? l ? (u = n * t.width, f = i * e.height) : (u = i * t.height, f = n * e.width) : o === "start" ? f = e.width : o === "end" ? u = t.width : o !== "inner" && (u = t.width / 2, f = e.width / 2), this.paddingLeft = Math.max((u - h + r) * this.width / (this.width - h), 0), this.paddingRight = Math.max((f - d + r) * this.width / (this.width - d), 0);
    } else {
      let h = e.height / 2, d = t.height / 2;
      o === "start" ? (h = 0, d = t.height) : o === "end" && (h = e.height, d = 0), this.paddingTop = h + r, this.paddingBottom = d + r;
    }
  }
  _handleMargins() {
    this._margins && (this._margins.left = Math.max(this.paddingLeft, this._margins.left), this._margins.top = Math.max(this.paddingTop, this._margins.top), this._margins.right = Math.max(this.paddingRight, this._margins.right), this._margins.bottom = Math.max(this.paddingBottom, this._margins.bottom));
  }
  afterFit() {
    B(this.options.afterFit, [
      this
    ]);
  }
  isHorizontal() {
    const { axis: t, position: e } = this.options;
    return e === "top" || e === "bottom" || t === "x";
  }
  isFullSize() {
    return this.options.fullSize;
  }
  _convertTicksToLabels(t) {
    this.beforeTickToLabelConversion(), this.generateTickLabels(t);
    let e, i;
    for (e = 0, i = t.length; e < i; e++)
      D(t[e].label) && (t.splice(e, 1), i--, e--);
    this.afterTickToLabelConversion();
  }
  _getLabelSizes() {
    let t = this._labelSizes;
    if (!t) {
      const e = this.options.ticks.sampleSize;
      let i = this.ticks;
      e < i.length && (i = As(i, e)), this._labelSizes = t = this._computeLabelSizes(i, i.length, this.options.ticks.maxTicksLimit);
    }
    return t;
  }
  _computeLabelSizes(t, e, i) {
    const { ctx: n, _longestTextCache: o } = this, r = [], a = [], c = Math.floor(e / Cs(e, i));
    let l = 0, h = 0, d, u, f, g, p, m, y, b, x, w, v;
    for (d = 0; d < e; d += c) {
      if (g = t[d].label, p = this._resolveTickFontOptions(d), n.font = m = p.string, y = o[m] = o[m] || {
        data: {},
        gc: []
      }, b = p.lineHeight, x = w = 0, !D(g) && !V(g))
        x = vi(n, y.data, y.gc, x, g), w = b;
      else if (V(g))
        for (u = 0, f = g.length; u < f; ++u)
          v = g[u], !D(v) && !V(v) && (x = vi(n, y.data, y.gc, x, v), w += b);
      r.push(x), a.push(w), l = Math.max(x, l), h = Math.max(w, h);
    }
    Pl(o, e);
    const M = r.indexOf(l), _ = a.indexOf(h), C = (A) => ({
      width: r[A] || 0,
      height: a[A] || 0
    });
    return {
      first: C(0),
      last: C(e - 1),
      widest: C(M),
      highest: C(_),
      widths: r,
      heights: a
    };
  }
  getLabelForValue(t) {
    return t;
  }
  getPixelForValue(t, e) {
    return NaN;
  }
  getValueForPixel(t) {
  }
  getPixelForTick(t) {
    const e = this.ticks;
    return t < 0 || t > e.length - 1 ? null : this.getPixelForValue(e[t].value);
  }
  getPixelForDecimal(t) {
    this._reversePixels && (t = 1 - t);
    const e = this._startPixel + t * this._length;
    return ga(this._alignToPixels ? Vt(this.chart, e, 0) : e);
  }
  getDecimalForPixel(t) {
    const e = (t - this._startPixel) / this._length;
    return this._reversePixels ? 1 - e : e;
  }
  getBasePixel() {
    return this.getPixelForValue(this.getBaseValue());
  }
  getBaseValue() {
    const { min: t, max: e } = this;
    return t < 0 && e < 0 ? e : t > 0 && e > 0 ? t : 0;
  }
  getContext(t) {
    const e = this.ticks || [];
    if (t >= 0 && t < e.length) {
      const i = e[t];
      return i.$context || (i.$context = kl(this.getContext(), t, i));
    }
    return this.$context || (this.$context = Tl(this.chart.getContext(), this));
  }
  _tickSize() {
    const t = this.options.ticks, e = gt(this.labelRotation), i = Math.abs(Math.cos(e)), n = Math.abs(Math.sin(e)), o = this._getLabelSizes(), r = t.autoSkipPadding || 0, a = o ? o.widest.width + r : 0, c = o ? o.highest.height + r : 0;
    return this.isHorizontal() ? c * i > a * n ? a / i : c / n : c * n < a * i ? c / i : a / n;
  }
  _isVisible() {
    const t = this.options.display;
    return t !== "auto" ? !!t : this.getMatchingVisibleMetas().length > 0;
  }
  _computeGridLineItems(t) {
    const e = this.axis, i = this.chart, n = this.options, { grid: o, position: r, border: a } = n, c = o.offset, l = this.isHorizontal(), d = this.ticks.length + (c ? 1 : 0), u = ye(o), f = [], g = a.setContext(this.getContext()), p = g.display ? g.width : 0, m = p / 2, y = function(H) {
      return Vt(i, H, p);
    };
    let b, x, w, v, M, _, C, A, T, k, E, Q;
    if (r === "top")
      b = y(this.bottom), _ = this.bottom - u, A = b - m, k = y(t.top) + m, Q = t.bottom;
    else if (r === "bottom")
      b = y(this.top), k = t.top, Q = y(t.bottom) - m, _ = b + m, A = this.top + u;
    else if (r === "left")
      b = y(this.right), M = this.right - u, C = b - m, T = y(t.left) + m, E = t.right;
    else if (r === "right")
      b = y(this.left), T = t.left, E = y(t.right) - m, M = b + m, C = this.left + u;
    else if (e === "x") {
      if (r === "center")
        b = y((t.top + t.bottom) / 2 + 0.5);
      else if (I(r)) {
        const H = Object.keys(r)[0], X = r[H];
        b = y(this.chart.scales[H].getPixelForValue(X));
      }
      k = t.top, Q = t.bottom, _ = b + m, A = _ + u;
    } else if (e === "y") {
      if (r === "center")
        b = y((t.left + t.right) / 2);
      else if (I(r)) {
        const H = Object.keys(r)[0], X = r[H];
        b = y(this.chart.scales[H].getPixelForValue(X));
      }
      M = b - m, C = M - u, T = t.left, E = t.right;
    }
    const ct = P(n.ticks.maxTicksLimit, d), N = Math.max(1, Math.ceil(d / ct));
    for (x = 0; x < d; x += N) {
      const H = this.getContext(x), X = o.setContext(H), ft = a.setContext(H), Z = X.lineWidth, Qt = X.color, je = ft.dash || [], Jt = ft.dashOffset, ue = X.tickWidth, zt = X.tickColor, fe = X.tickBorderDash || [], Nt = X.tickBorderDashOffset;
      w = Al(this, x, c), w !== void 0 && (v = Vt(i, w, Z), l ? M = C = T = E = v : _ = A = k = Q = v, f.push({
        tx1: M,
        ty1: _,
        tx2: C,
        ty2: A,
        x1: T,
        y1: k,
        x2: E,
        y2: Q,
        width: Z,
        color: Qt,
        borderDash: je,
        borderDashOffset: Jt,
        tickWidth: ue,
        tickColor: zt,
        tickBorderDash: fe,
        tickBorderDashOffset: Nt
      }));
    }
    return this._ticksLength = d, this._borderValue = b, f;
  }
  _computeLabelItems(t) {
    const e = this.axis, i = this.options, { position: n, ticks: o } = i, r = this.isHorizontal(), a = this.ticks, { align: c, crossAlign: l, padding: h, mirror: d } = o, u = ye(i.grid), f = u + h, g = d ? -h : f, p = -gt(this.labelRotation), m = [];
    let y, b, x, w, v, M, _, C, A, T, k, E, Q = "middle";
    if (n === "top")
      M = this.bottom - g, _ = this._getXAxisLabelAlignment();
    else if (n === "bottom")
      M = this.top + g, _ = this._getXAxisLabelAlignment();
    else if (n === "left") {
      const N = this._getYAxisLabelAlignment(u);
      _ = N.textAlign, v = N.x;
    } else if (n === "right") {
      const N = this._getYAxisLabelAlignment(u);
      _ = N.textAlign, v = N.x;
    } else if (e === "x") {
      if (n === "center")
        M = (t.top + t.bottom) / 2 + f;
      else if (I(n)) {
        const N = Object.keys(n)[0], H = n[N];
        M = this.chart.scales[N].getPixelForValue(H) + f;
      }
      _ = this._getXAxisLabelAlignment();
    } else if (e === "y") {
      if (n === "center")
        v = (t.left + t.right) / 2 - f;
      else if (I(n)) {
        const N = Object.keys(n)[0], H = n[N];
        v = this.chart.scales[N].getPixelForValue(H);
      }
      _ = this._getYAxisLabelAlignment(u).textAlign;
    }
    e === "y" && (c === "start" ? Q = "top" : c === "end" && (Q = "bottom"));
    const ct = this._getLabelSizes();
    for (y = 0, b = a.length; y < b; ++y) {
      x = a[y], w = x.label;
      const N = o.setContext(this.getContext(y));
      C = this.getPixelForTick(y) + o.labelOffset, A = this._resolveTickFontOptions(y), T = A.lineHeight, k = V(w) ? w.length : 1;
      const H = k / 2, X = N.color, ft = N.textStrokeColor, Z = N.textStrokeWidth;
      let Qt = _;
      r ? (v = C, _ === "inner" && (y === b - 1 ? Qt = this.options.reverse ? "left" : "right" : y === 0 ? Qt = this.options.reverse ? "right" : "left" : Qt = "center"), n === "top" ? l === "near" || p !== 0 ? E = -k * T + T / 2 : l === "center" ? E = -ct.highest.height / 2 - H * T + T : E = -ct.highest.height + T / 2 : l === "near" || p !== 0 ? E = T / 2 : l === "center" ? E = ct.highest.height / 2 - H * T : E = ct.highest.height - k * T, d && (E *= -1), p !== 0 && !N.showLabelBackdrop && (v += T / 2 * Math.sin(p))) : (M = C, E = (1 - k) * T / 2);
      let je;
      if (N.showLabelBackdrop) {
        const Jt = nt(N.backdropPadding), ue = ct.heights[y], zt = ct.widths[y];
        let fe = E - Jt.top, Nt = 0 - Jt.left;
        switch (Q) {
          case "middle":
            fe -= ue / 2;
            break;
          case "bottom":
            fe -= ue;
            break;
        }
        switch (_) {
          case "center":
            Nt -= zt / 2;
            break;
          case "right":
            Nt -= zt;
            break;
          case "inner":
            y === b - 1 ? Nt -= zt : y > 0 && (Nt -= zt / 2);
            break;
        }
        je = {
          left: Nt,
          top: fe,
          width: zt + Jt.width,
          height: ue + Jt.height,
          color: N.backdropColor
        };
      }
      m.push({
        label: w,
        font: A,
        textOffset: E,
        options: {
          rotation: p,
          color: X,
          strokeColor: ft,
          strokeWidth: Z,
          textAlign: Qt,
          textBaseline: Q,
          translation: [
            v,
            M
          ],
          backdrop: je
        }
      });
    }
    return m;
  }
  _getXAxisLabelAlignment() {
    const { position: t, ticks: e } = this.options;
    if (-gt(this.labelRotation))
      return t === "top" ? "left" : "right";
    let n = "center";
    return e.align === "start" ? n = "left" : e.align === "end" ? n = "right" : e.align === "inner" && (n = "inner"), n;
  }
  _getYAxisLabelAlignment(t) {
    const { position: e, ticks: { crossAlign: i, mirror: n, padding: o } } = this.options, r = this._getLabelSizes(), a = t + o, c = r.widest.width;
    let l, h;
    return e === "left" ? n ? (h = this.right + o, i === "near" ? l = "left" : i === "center" ? (l = "center", h += c / 2) : (l = "right", h += c)) : (h = this.right - a, i === "near" ? l = "right" : i === "center" ? (l = "center", h -= c / 2) : (l = "left", h = this.left)) : e === "right" ? n ? (h = this.left + o, i === "near" ? l = "right" : i === "center" ? (l = "center", h -= c / 2) : (l = "left", h -= c)) : (h = this.left + a, i === "near" ? l = "left" : i === "center" ? (l = "center", h += c / 2) : (l = "right", h = this.right)) : l = "right", {
      textAlign: l,
      x: h
    };
  }
  _computeLabelArea() {
    if (this.options.ticks.mirror)
      return;
    const t = this.chart, e = this.options.position;
    if (e === "left" || e === "right")
      return {
        top: 0,
        left: this.left,
        bottom: t.height,
        right: this.right
      };
    if (e === "top" || e === "bottom")
      return {
        top: this.top,
        left: 0,
        bottom: this.bottom,
        right: t.width
      };
  }
  drawBackground() {
    const { ctx: t, options: { backgroundColor: e }, left: i, top: n, width: o, height: r } = this;
    e && (t.save(), t.fillStyle = e, t.fillRect(i, n, o, r), t.restore());
  }
  getLineWidthForValue(t) {
    const e = this.options.grid;
    if (!this._isVisible() || !e.display)
      return 0;
    const n = this.ticks.findIndex((o) => o.value === t);
    return n >= 0 ? e.setContext(this.getContext(n)).lineWidth : 0;
  }
  drawGrid(t) {
    const e = this.options.grid, i = this.ctx, n = this._gridLineItems || (this._gridLineItems = this._computeGridLineItems(t));
    let o, r;
    const a = (c, l, h) => {
      !h.width || !h.color || (i.save(), i.lineWidth = h.width, i.strokeStyle = h.color, i.setLineDash(h.borderDash || []), i.lineDashOffset = h.borderDashOffset, i.beginPath(), i.moveTo(c.x, c.y), i.lineTo(l.x, l.y), i.stroke(), i.restore());
    };
    if (e.display)
      for (o = 0, r = n.length; o < r; ++o) {
        const c = n[o];
        e.drawOnChartArea && a({
          x: c.x1,
          y: c.y1
        }, {
          x: c.x2,
          y: c.y2
        }, c), e.drawTicks && a({
          x: c.tx1,
          y: c.ty1
        }, {
          x: c.tx2,
          y: c.ty2
        }, {
          color: c.tickColor,
          width: c.tickWidth,
          borderDash: c.tickBorderDash,
          borderDashOffset: c.tickBorderDashOffset
        });
      }
  }
  drawBorder() {
    const { chart: t, ctx: e, options: { border: i, grid: n } } = this, o = i.setContext(this.getContext()), r = i.display ? o.width : 0;
    if (!r)
      return;
    const a = n.setContext(this.getContext(0)).lineWidth, c = this._borderValue;
    let l, h, d, u;
    this.isHorizontal() ? (l = Vt(t, this.left, r) - r / 2, h = Vt(t, this.right, a) + a / 2, d = u = c) : (d = Vt(t, this.top, r) - r / 2, u = Vt(t, this.bottom, a) + a / 2, l = h = c), e.save(), e.lineWidth = o.width, e.strokeStyle = o.color, e.beginPath(), e.moveTo(l, d), e.lineTo(h, u), e.stroke(), e.restore();
  }
  drawLabels(t) {
    if (!this.options.ticks.display)
      return;
    const i = this.ctx, n = this._computeLabelArea();
    n && ki(i, n);
    const o = this.getLabelItems(t);
    for (const r of o) {
      const a = r.options, c = r.font, l = r.label, h = r.textOffset;
      Gt(i, l, 0, h, c, a);
    }
    n && Di(i);
  }
  drawTitle() {
    const { ctx: t, options: { position: e, title: i, reverse: n } } = this;
    if (!i.display)
      return;
    const o = G(i.font), r = nt(i.padding), a = i.align;
    let c = o.lineHeight / 2;
    e === "bottom" || e === "center" || I(e) ? (c += r.bottom, V(i.text) && (c += o.lineHeight * (i.text.length - 1))) : c += r.top;
    const { titleX: l, titleY: h, maxWidth: d, rotation: u } = Il(this, c, e, a);
    Gt(t, i.text, 0, 0, o, {
      color: i.color,
      maxWidth: d,
      rotation: u,
      textAlign: Dl(a, e, n),
      textBaseline: "middle",
      translation: [
        l,
        h
      ]
    });
  }
  draw(t) {
    this._isVisible() && (this.drawBackground(), this.drawGrid(t), this.drawBorder(), this.drawTitle(), this.drawLabels(t));
  }
  _layers() {
    const t = this.options, e = t.ticks && t.ticks.z || 0, i = P(t.grid && t.grid.z, -1), n = P(t.border && t.border.z, 0);
    return !this._isVisible() || this.draw !== Kt.prototype.draw ? [
      {
        z: e,
        draw: (o) => {
          this.draw(o);
        }
      }
    ] : [
      {
        z: i,
        draw: (o) => {
          this.drawBackground(), this.drawGrid(o), this.drawTitle();
        }
      },
      {
        z: n,
        draw: () => {
          this.drawBorder();
        }
      },
      {
        z: e,
        draw: (o) => {
          this.drawLabels(o);
        }
      }
    ];
  }
  getMatchingVisibleMetas(t) {
    const e = this.chart.getSortedVisibleDatasetMetas(), i = this.axis + "AxisID", n = [];
    let o, r;
    for (o = 0, r = e.length; o < r; ++o) {
      const a = e[o];
      a[i] === this.id && (!t || a.type === t) && n.push(a);
    }
    return n;
  }
  _resolveTickFontOptions(t) {
    const e = this.options.ticks.setContext(this.getContext(t));
    return G(e.font);
  }
  _maxDigits() {
    const t = this._resolveTickFontOptions(0).lineHeight;
    return (this.isHorizontal() ? this.width : this.height) / t;
  }
}
class ei {
  constructor(t, e, i) {
    this.type = t, this.scope = e, this.override = i, this.items = /* @__PURE__ */ Object.create(null);
  }
  isForType(t) {
    return Object.prototype.isPrototypeOf.call(this.type.prototype, t.prototype);
  }
  register(t) {
    const e = Object.getPrototypeOf(t);
    let i;
    Rl(e) && (i = this.register(e));
    const n = this.items, o = t.id, r = this.scope + "." + o;
    if (!o)
      throw new Error("class does not have id: " + t);
    return o in n || (n[o] = t, El(t, r, i), this.override && $.override(t.id, t.overrides)), r;
  }
  get(t) {
    return this.items[t];
  }
  unregister(t) {
    const e = this.items, i = t.id, n = this.scope;
    i in e && delete e[i], n && i in $[n] && (delete $[n][i], this.override && delete qt[i]);
  }
}
function El(s, t, e) {
  const i = Re(/* @__PURE__ */ Object.create(null), [
    e ? $.get(e) : {},
    $.get(t),
    s.defaults
  ]);
  $.set(t, i), s.defaultRoutes && Ol(t, s.defaultRoutes), s.descriptors && $.describe(t, s.descriptors);
}
function Ol(s, t) {
  Object.keys(t).forEach((e) => {
    const i = e.split("."), n = i.pop(), o = [
      s
    ].concat(i).join("."), r = t[e].split("."), a = r.pop(), c = r.join(".");
    $.route(o, n, c, a);
  });
}
function Rl(s) {
  return "id" in s && "defaults" in s;
}
class Fl {
  constructor() {
    this.controllers = new ei(pt, "datasets", !0), this.elements = new ei(mt, "elements"), this.plugins = new ei(Object, "plugins"), this.scales = new ei(Kt, "scales"), this._typedRegistries = [
      this.controllers,
      this.scales,
      this.elements
    ];
  }
  add(...t) {
    this._each("register", t);
  }
  remove(...t) {
    this._each("unregister", t);
  }
  addControllers(...t) {
    this._each("register", t, this.controllers);
  }
  addElements(...t) {
    this._each("register", t, this.elements);
  }
  addPlugins(...t) {
    this._each("register", t, this.plugins);
  }
  addScales(...t) {
    this._each("register", t, this.scales);
  }
  getController(t) {
    return this._get(t, this.controllers, "controller");
  }
  getElement(t) {
    return this._get(t, this.elements, "element");
  }
  getPlugin(t) {
    return this._get(t, this.plugins, "plugin");
  }
  getScale(t) {
    return this._get(t, this.scales, "scale");
  }
  removeControllers(...t) {
    this._each("unregister", t, this.controllers);
  }
  removeElements(...t) {
    this._each("unregister", t, this.elements);
  }
  removePlugins(...t) {
    this._each("unregister", t, this.plugins);
  }
  removeScales(...t) {
    this._each("unregister", t, this.scales);
  }
  _each(t, e, i) {
    [
      ...e
    ].forEach((n) => {
      const o = i || this._getRegistryForType(n);
      i || o.isForType(n) || o === this.plugins && n.id ? this._exec(t, o, n) : z(n, (r) => {
        const a = i || this._getRegistryForType(r);
        this._exec(t, a, r);
      });
    });
  }
  _exec(t, e, i) {
    const n = _n(t);
    B(i["before" + n], [], i), e[t](i), B(i["after" + n], [], i);
  }
  _getRegistryForType(t) {
    for (let e = 0; e < this._typedRegistries.length; e++) {
      const i = this._typedRegistries[e];
      if (i.isForType(t))
        return i;
    }
    return this.plugins;
  }
  _get(t, e, i) {
    const n = e.get(t);
    if (n === void 0)
      throw new Error('"' + t + '" is not a registered ' + i + ".");
    return n;
  }
}
var bt = /* @__PURE__ */ new Fl();
class Ll {
  constructor() {
    this._init = [];
  }
  notify(t, e, i, n) {
    e === "beforeInit" && (this._init = this._createDescriptors(t, !0), this._notify(this._init, t, "install"));
    const o = n ? this._descriptors(t).filter(n) : this._descriptors(t), r = this._notify(o, t, e, i);
    return e === "afterDestroy" && (this._notify(o, t, "stop"), this._notify(this._init, t, "uninstall")), r;
  }
  _notify(t, e, i, n) {
    n = n || {};
    for (const o of t) {
      const r = o.plugin, a = r[i], c = [
        e,
        n,
        o.options
      ];
      if (B(a, c, r) === !1 && n.cancelable)
        return !1;
    }
    return !0;
  }
  invalidate() {
    D(this._cache) || (this._oldCache = this._cache, this._cache = void 0);
  }
  _descriptors(t) {
    if (this._cache)
      return this._cache;
    const e = this._cache = this._createDescriptors(t);
    return this._notifyStateChanges(t), e;
  }
  _createDescriptors(t, e) {
    const i = t && t.config, n = P(i.options && i.options.plugins, {}), o = zl(i);
    return n === !1 && !e ? [] : Bl(t, o, n, e);
  }
  _notifyStateChanges(t) {
    const e = this._oldCache || [], i = this._cache, n = (o, r) => o.filter((a) => !r.some((c) => a.plugin.id === c.plugin.id));
    this._notify(n(e, i), t, "stop"), this._notify(n(i, e), t, "start");
  }
}
function zl(s) {
  const t = {}, e = [], i = Object.keys(bt.plugins.items);
  for (let o = 0; o < i.length; o++)
    e.push(bt.getPlugin(i[o]));
  const n = s.plugins || [];
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    e.indexOf(r) === -1 && (e.push(r), t[r.id] = !0);
  }
  return {
    plugins: e,
    localIds: t
  };
}
function Nl(s, t) {
  return !t && s === !1 ? null : s === !0 ? {} : s;
}
function Bl(s, { plugins: t, localIds: e }, i, n) {
  const o = [], r = s.getContext();
  for (const a of t) {
    const c = a.id, l = Nl(i[c], n);
    l !== null && o.push({
      plugin: a,
      options: Vl(s.config, {
        plugin: a,
        local: e[c]
      }, l, r)
    });
  }
  return o;
}
function Vl(s, { plugin: t, local: e }, i, n) {
  const o = s.pluginScopeKeys(t), r = s.getOptionScopes(i, o);
  return e && t.defaults && r.push(t.defaults), s.createResolver(r, n, [
    ""
  ], {
    scriptable: !1,
    indexable: !1,
    allKeys: !0
  });
}
function an(s, t) {
  const e = $.datasets[s] || {};
  return ((t.datasets || {})[s] || {}).indexAxis || t.indexAxis || e.indexAxis || "x";
}
function Wl(s, t) {
  let e = s;
  return s === "_index_" ? e = t : s === "_value_" && (e = t === "x" ? "y" : "x"), e;
}
function Hl(s, t) {
  return s === t ? "_index_" : "_value_";
}
function Ts(s) {
  if (s === "x" || s === "y" || s === "r")
    return s;
}
function $l(s) {
  if (s === "top" || s === "bottom")
    return "x";
  if (s === "left" || s === "right")
    return "y";
}
function cn(s, ...t) {
  if (Ts(s))
    return s;
  for (const e of t) {
    const i = e.axis || $l(e.position) || s.length > 1 && Ts(s[0].toLowerCase());
    if (i)
      return i;
  }
  throw new Error(`Cannot determine type of '${s}' axis. Please provide 'axis' or 'position' option.`);
}
function ks(s, t, e) {
  if (e[t + "AxisID"] === s)
    return {
      axis: t
    };
}
function jl(s, t) {
  if (t.data && t.data.datasets) {
    const e = t.data.datasets.filter((i) => i.xAxisID === s || i.yAxisID === s);
    if (e.length)
      return ks(s, "x", e[0]) || ks(s, "y", e[0]);
  }
  return {};
}
function Yl(s, t) {
  const e = qt[s.type] || {
    scales: {}
  }, i = t.scales || {}, n = an(s.type, t), o = /* @__PURE__ */ Object.create(null);
  return Object.keys(i).forEach((r) => {
    const a = i[r];
    if (!I(a))
      return console.error(`Invalid scale configuration for scale: ${r}`);
    if (a._proxy)
      return console.warn(`Ignoring resolver passed as options for scale: ${r}`);
    const c = cn(r, a, jl(r, s), $.scales[a.type]), l = Hl(c, n), h = e.scales || {};
    o[r] = Te(/* @__PURE__ */ Object.create(null), [
      {
        axis: c
      },
      a,
      h[c],
      h[l]
    ]);
  }), s.data.datasets.forEach((r) => {
    const a = r.type || s.type, c = r.indexAxis || an(a, t), h = (qt[a] || {}).scales || {};
    Object.keys(h).forEach((d) => {
      const u = Wl(d, c), f = r[u + "AxisID"] || u;
      o[f] = o[f] || /* @__PURE__ */ Object.create(null), Te(o[f], [
        {
          axis: u
        },
        i[f],
        h[d]
      ]);
    });
  }), Object.keys(o).forEach((r) => {
    const a = o[r];
    Te(a, [
      $.scales[a.type],
      $.scale
    ]);
  }), o;
}
function nr(s) {
  const t = s.options || (s.options = {});
  t.plugins = P(t.plugins, {}), t.scales = Yl(s, t);
}
function sr(s) {
  return s = s || {}, s.datasets = s.datasets || [], s.labels = s.labels || [], s;
}
function Xl(s) {
  return s = s || {}, s.data = sr(s.data), nr(s), s;
}
const Ds = /* @__PURE__ */ new Map(), or = /* @__PURE__ */ new Set();
function ii(s, t) {
  let e = Ds.get(s);
  return e || (e = t(), Ds.set(s, e), or.add(e)), e;
}
const be = (s, t, e) => {
  const i = Rt(t, e);
  i !== void 0 && s.add(i);
};
class Ul {
  constructor(t) {
    this._config = Xl(t), this._scopeCache = /* @__PURE__ */ new Map(), this._resolverCache = /* @__PURE__ */ new Map();
  }
  get platform() {
    return this._config.platform;
  }
  get type() {
    return this._config.type;
  }
  set type(t) {
    this._config.type = t;
  }
  get data() {
    return this._config.data;
  }
  set data(t) {
    this._config.data = sr(t);
  }
  get options() {
    return this._config.options;
  }
  set options(t) {
    this._config.options = t;
  }
  get plugins() {
    return this._config.plugins;
  }
  update() {
    const t = this._config;
    this.clearCache(), nr(t);
  }
  clearCache() {
    this._scopeCache.clear(), this._resolverCache.clear();
  }
  datasetScopeKeys(t) {
    return ii(t, () => [
      [
        `datasets.${t}`,
        ""
      ]
    ]);
  }
  datasetAnimationScopeKeys(t, e) {
    return ii(`${t}.transition.${e}`, () => [
      [
        `datasets.${t}.transitions.${e}`,
        `transitions.${e}`
      ],
      [
        `datasets.${t}`,
        ""
      ]
    ]);
  }
  datasetElementScopeKeys(t, e) {
    return ii(`${t}-${e}`, () => [
      [
        `datasets.${t}.elements.${e}`,
        `datasets.${t}`,
        `elements.${e}`,
        ""
      ]
    ]);
  }
  pluginScopeKeys(t) {
    const e = t.id, i = this.type;
    return ii(`${i}-plugin-${e}`, () => [
      [
        `plugins.${e}`,
        ...t.additionalOptionScopes || []
      ]
    ]);
  }
  _cachedScopes(t, e) {
    const i = this._scopeCache;
    let n = i.get(t);
    return (!n || e) && (n = /* @__PURE__ */ new Map(), i.set(t, n)), n;
  }
  getOptionScopes(t, e, i) {
    const { options: n, type: o } = this, r = this._cachedScopes(t, i), a = r.get(e);
    if (a)
      return a;
    const c = /* @__PURE__ */ new Set();
    e.forEach((h) => {
      t && (c.add(t), h.forEach((d) => be(c, t, d))), h.forEach((d) => be(c, n, d)), h.forEach((d) => be(c, qt[o] || {}, d)), h.forEach((d) => be(c, $, d)), h.forEach((d) => be(c, sn, d));
    });
    const l = Array.from(c);
    return l.length === 0 && l.push(/* @__PURE__ */ Object.create(null)), or.has(e) && r.set(e, l), l;
  }
  chartOptionScopes() {
    const { options: t, type: e } = this;
    return [
      t,
      qt[e] || {},
      $.datasets[e] || {},
      {
        type: e
      },
      $,
      sn
    ];
  }
  resolveNamedOptions(t, e, i, n = [
    ""
  ]) {
    const o = {
      $shared: !0
    }, { resolver: r, subPrefixes: a } = Is(this._resolverCache, t, n);
    let c = r;
    if (Gl(r, e)) {
      o.$shared = !1, i = Ft(i) ? i() : i;
      const l = this.createResolver(t, i, a);
      c = le(r, i, l);
    }
    for (const l of e)
      o[l] = c[l];
    return o;
  }
  createResolver(t, e, i = [
    ""
  ], n) {
    const { resolver: o } = Is(this._resolverCache, t, i);
    return I(e) ? le(o, e, void 0, n) : o;
  }
}
function Is(s, t, e) {
  let i = s.get(t);
  i || (i = /* @__PURE__ */ new Map(), s.set(t, i));
  const n = e.join();
  let o = i.get(n);
  return o || (o = {
    resolver: Dn(t, e),
    subPrefixes: e.filter((a) => !a.toLowerCase().includes("hover"))
  }, i.set(n, o)), o;
}
const ql = (s) => I(s) && Object.getOwnPropertyNames(s).some((t) => Ft(s[t]));
function Gl(s, t) {
  const { isScriptable: e, isIndexable: i } = zo(s);
  for (const n of t) {
    const o = e(n), r = i(n), a = (r || o) && s[n];
    if (o && (Ft(a) || ql(a)) || r && V(a))
      return !0;
  }
  return !1;
}
var Kl = "4.5.0";
const Ql = [
  "top",
  "bottom",
  "left",
  "right",
  "chartArea"
];
function Es(s, t) {
  return s === "top" || s === "bottom" || Ql.indexOf(s) === -1 && t === "x";
}
function Os(s, t) {
  return function(e, i) {
    return e[s] === i[s] ? e[t] - i[t] : e[s] - i[s];
  };
}
function Rs(s) {
  const t = s.chart, e = t.options.animation;
  t.notifyPlugins("afterRender"), B(e && e.onComplete, [
    s
  ], t);
}
function Jl(s) {
  const t = s.chart, e = t.options.animation;
  B(e && e.onProgress, [
    s
  ], t);
}
function rr(s) {
  return On() && typeof s == "string" ? s = document.getElementById(s) : s && s.length && (s = s[0]), s && s.canvas && (s = s.canvas), s;
}
const gi = {}, Fs = (s) => {
  const t = rr(s);
  return Object.values(gi).filter((e) => e.canvas === t).pop();
};
function Zl(s, t, e) {
  const i = Object.keys(s);
  for (const n of i) {
    const o = +n;
    if (o >= t) {
      const r = s[n];
      delete s[n], (e > 0 || o > t) && (s[o + e] = r);
    }
  }
}
function th(s, t, e, i) {
  return !e || s.type === "mouseout" ? null : i ? t : s;
}
class dt {
  static register(...t) {
    bt.add(...t), Ls();
  }
  static unregister(...t) {
    bt.remove(...t), Ls();
  }
  constructor(t, e) {
    const i = this.config = new Ul(e), n = rr(t), o = Fs(n);
    if (o)
      throw new Error("Canvas is already in use. Chart with ID '" + o.id + "' must be destroyed before the canvas with ID '" + o.canvas.id + "' can be reused.");
    const r = i.createResolver(i.chartOptionScopes(), this.getContext());
    this.platform = new (i.platform || bl(n))(), this.platform.updateConfig(i);
    const a = this.platform.acquireContext(n, r.aspectRatio), c = a && a.canvas, l = c && c.height, h = c && c.width;
    if (this.id = ea(), this.ctx = a, this.canvas = c, this.width = h, this.height = l, this._options = r, this._aspectRatio = this.aspectRatio, this._layers = [], this._metasets = [], this._stacks = void 0, this.boxes = [], this.currentDevicePixelRatio = void 0, this.chartArea = void 0, this._active = [], this._lastEvent = void 0, this._listeners = {}, this._responsiveListeners = void 0, this._sortedMetasets = [], this.scales = {}, this._plugins = new Ll(), this.$proxies = {}, this._hiddenIndices = {}, this.attached = !1, this._animationsDisabled = void 0, this.$context = void 0, this._doResize = ba((d) => this.update(d), r.resizeDelay || 0), this._dataChanges = [], gi[this.id] = this, !a || !c) {
      console.error("Failed to create chart: can't acquire context from the given item");
      return;
    }
    Mt.listen(this, "complete", Rs), Mt.listen(this, "progress", Jl), this._initialize(), this.attached && this.update();
  }
  get aspectRatio() {
    const { options: { aspectRatio: t, maintainAspectRatio: e }, width: i, height: n, _aspectRatio: o } = this;
    return D(t) ? e && o ? o : n ? i / n : null : t;
  }
  get data() {
    return this.config.data;
  }
  set data(t) {
    this.config.data = t;
  }
  get options() {
    return this._options;
  }
  set options(t) {
    this.config.options = t;
  }
  get registry() {
    return bt;
  }
  _initialize() {
    return this.notifyPlugins("beforeInit"), this.options.responsive ? this.resize() : ss(this, this.options.devicePixelRatio), this.bindEvents(), this.notifyPlugins("afterInit"), this;
  }
  clear() {
    return es(this.canvas, this.ctx), this;
  }
  stop() {
    return Mt.stop(this), this;
  }
  resize(t, e) {
    Mt.running(this) ? this._resizeBeforeDraw = {
      width: t,
      height: e
    } : this._resize(t, e);
  }
  _resize(t, e) {
    const i = this.options, n = this.canvas, o = i.maintainAspectRatio && this.aspectRatio, r = this.platform.getMaximumSize(n, t, e, o), a = i.devicePixelRatio || this.platform.getDevicePixelRatio(), c = this.width ? "resize" : "attach";
    this.width = r.width, this.height = r.height, this._aspectRatio = this.aspectRatio, ss(this, a, !0) && (this.notifyPlugins("resize", {
      size: r
    }), B(i.onResize, [
      this,
      r
    ], this), this.attached && this._doResize(c) && this.render());
  }
  ensureScalesHaveIDs() {
    const e = this.options.scales || {};
    z(e, (i, n) => {
      i.id = n;
    });
  }
  buildOrUpdateScales() {
    const t = this.options, e = t.scales, i = this.scales, n = Object.keys(i).reduce((r, a) => (r[a] = !1, r), {});
    let o = [];
    e && (o = o.concat(Object.keys(e).map((r) => {
      const a = e[r], c = cn(r, a), l = c === "r", h = c === "x";
      return {
        options: a,
        dposition: l ? "chartArea" : h ? "bottom" : "left",
        dtype: l ? "radialLinear" : h ? "category" : "linear"
      };
    }))), z(o, (r) => {
      const a = r.options, c = a.id, l = cn(c, a), h = P(a.type, r.dtype);
      (a.position === void 0 || Es(a.position, l) !== Es(r.dposition)) && (a.position = r.dposition), n[c] = !0;
      let d = null;
      if (c in i && i[c].type === h)
        d = i[c];
      else {
        const u = bt.getScale(h);
        d = new u({
          id: c,
          type: h,
          ctx: this.ctx,
          chart: this
        }), i[d.id] = d;
      }
      d.init(a, t);
    }), z(n, (r, a) => {
      r || delete i[a];
    }), z(i, (r) => {
      it.configure(this, r, r.options), it.addBox(this, r);
    });
  }
  _updateMetasets() {
    const t = this._metasets, e = this.data.datasets.length, i = t.length;
    if (t.sort((n, o) => n.index - o.index), i > e) {
      for (let n = e; n < i; ++n)
        this._destroyDatasetMeta(n);
      t.splice(e, i - e);
    }
    this._sortedMetasets = t.slice(0).sort(Os("order", "index"));
  }
  _removeUnreferencedMetasets() {
    const { _metasets: t, data: { datasets: e } } = this;
    t.length > e.length && delete this._stacks, t.forEach((i, n) => {
      e.filter((o) => o === i._dataset).length === 0 && this._destroyDatasetMeta(n);
    });
  }
  buildOrUpdateControllers() {
    const t = [], e = this.data.datasets;
    let i, n;
    for (this._removeUnreferencedMetasets(), i = 0, n = e.length; i < n; i++) {
      const o = e[i];
      let r = this.getDatasetMeta(i);
      const a = o.type || this.config.type;
      if (r.type && r.type !== a && (this._destroyDatasetMeta(i), r = this.getDatasetMeta(i)), r.type = a, r.indexAxis = o.indexAxis || an(a, this.options), r.order = o.order || 0, r.index = i, r.label = "" + o.label, r.visible = this.isDatasetVisible(i), r.controller)
        r.controller.updateIndex(i), r.controller.linkScales();
      else {
        const c = bt.getController(a), { datasetElementType: l, dataElementType: h } = $.datasets[a];
        Object.assign(c, {
          dataElementType: bt.getElement(h),
          datasetElementType: l && bt.getElement(l)
        }), r.controller = new c(this, i), t.push(r.controller);
      }
    }
    return this._updateMetasets(), t;
  }
  _resetElements() {
    z(this.data.datasets, (t, e) => {
      this.getDatasetMeta(e).controller.reset();
    }, this);
  }
  reset() {
    this._resetElements(), this.notifyPlugins("reset");
  }
  update(t) {
    const e = this.config;
    e.update();
    const i = this._options = e.createResolver(e.chartOptionScopes(), this.getContext()), n = this._animationsDisabled = !i.animation;
    if (this._updateScales(), this._checkEventBindings(), this._updateHiddenIndices(), this._plugins.invalidate(), this.notifyPlugins("beforeUpdate", {
      mode: t,
      cancelable: !0
    }) === !1)
      return;
    const o = this.buildOrUpdateControllers();
    this.notifyPlugins("beforeElementsUpdate");
    let r = 0;
    for (let l = 0, h = this.data.datasets.length; l < h; l++) {
      const { controller: d } = this.getDatasetMeta(l), u = !n && o.indexOf(d) === -1;
      d.buildOrUpdateElements(u), r = Math.max(+d.getMaxOverflow(), r);
    }
    r = this._minPadding = i.layout.autoPadding ? r : 0, this._updateLayout(r), n || z(o, (l) => {
      l.reset();
    }), this._updateDatasets(t), this.notifyPlugins("afterUpdate", {
      mode: t
    }), this._layers.sort(Os("z", "_idx"));
    const { _active: a, _lastEvent: c } = this;
    c ? this._eventHandler(c, !0) : a.length && this._updateHoverStyles(a, a, !0), this.render();
  }
  _updateScales() {
    z(this.scales, (t) => {
      it.removeBox(this, t);
    }), this.ensureScalesHaveIDs(), this.buildOrUpdateScales();
  }
  _checkEventBindings() {
    const t = this.options, e = new Set(Object.keys(this._listeners)), i = new Set(t.events);
    (!Xn(e, i) || !!this._responsiveListeners !== t.responsive) && (this.unbindEvents(), this.bindEvents());
  }
  _updateHiddenIndices() {
    const { _hiddenIndices: t } = this, e = this._getUniformDataChanges() || [];
    for (const { method: i, start: n, count: o } of e) {
      const r = i === "_removeElements" ? -o : o;
      Zl(t, n, r);
    }
  }
  _getUniformDataChanges() {
    const t = this._dataChanges;
    if (!t || !t.length)
      return;
    this._dataChanges = [];
    const e = this.data.datasets.length, i = (o) => new Set(t.filter((r) => r[0] === o).map((r, a) => a + "," + r.splice(1).join(","))), n = i(0);
    for (let o = 1; o < e; o++)
      if (!Xn(n, i(o)))
        return;
    return Array.from(n).map((o) => o.split(",")).map((o) => ({
      method: o[1],
      start: +o[2],
      count: +o[3]
    }));
  }
  _updateLayout(t) {
    if (this.notifyPlugins("beforeLayout", {
      cancelable: !0
    }) === !1)
      return;
    it.update(this, this.width, this.height, t);
    const e = this.chartArea, i = e.width <= 0 || e.height <= 0;
    this._layers = [], z(this.boxes, (n) => {
      i && n.position === "chartArea" || (n.configure && n.configure(), this._layers.push(...n._layers()));
    }, this), this._layers.forEach((n, o) => {
      n._idx = o;
    }), this.notifyPlugins("afterLayout");
  }
  _updateDatasets(t) {
    if (this.notifyPlugins("beforeDatasetsUpdate", {
      mode: t,
      cancelable: !0
    }) !== !1) {
      for (let e = 0, i = this.data.datasets.length; e < i; ++e)
        this.getDatasetMeta(e).controller.configure();
      for (let e = 0, i = this.data.datasets.length; e < i; ++e)
        this._updateDataset(e, Ft(t) ? t({
          datasetIndex: e
        }) : t);
      this.notifyPlugins("afterDatasetsUpdate", {
        mode: t
      });
    }
  }
  _updateDataset(t, e) {
    const i = this.getDatasetMeta(t), n = {
      meta: i,
      index: t,
      mode: e,
      cancelable: !0
    };
    this.notifyPlugins("beforeDatasetUpdate", n) !== !1 && (i.controller._update(e), n.cancelable = !1, this.notifyPlugins("afterDatasetUpdate", n));
  }
  render() {
    this.notifyPlugins("beforeRender", {
      cancelable: !0
    }) !== !1 && (Mt.has(this) ? this.attached && !Mt.running(this) && Mt.start(this) : (this.draw(), Rs({
      chart: this
    })));
  }
  draw() {
    let t;
    if (this._resizeBeforeDraw) {
      const { width: i, height: n } = this._resizeBeforeDraw;
      this._resizeBeforeDraw = null, this._resize(i, n);
    }
    if (this.clear(), this.width <= 0 || this.height <= 0 || this.notifyPlugins("beforeDraw", {
      cancelable: !0
    }) === !1)
      return;
    const e = this._layers;
    for (t = 0; t < e.length && e[t].z <= 0; ++t)
      e[t].draw(this.chartArea);
    for (this._drawDatasets(); t < e.length; ++t)
      e[t].draw(this.chartArea);
    this.notifyPlugins("afterDraw");
  }
  _getSortedDatasetMetas(t) {
    const e = this._sortedMetasets, i = [];
    let n, o;
    for (n = 0, o = e.length; n < o; ++n) {
      const r = e[n];
      (!t || r.visible) && i.push(r);
    }
    return i;
  }
  getSortedVisibleDatasetMetas() {
    return this._getSortedDatasetMetas(!0);
  }
  _drawDatasets() {
    if (this.notifyPlugins("beforeDatasetsDraw", {
      cancelable: !0
    }) === !1)
      return;
    const t = this.getSortedVisibleDatasetMetas();
    for (let e = t.length - 1; e >= 0; --e)
      this._drawDataset(t[e]);
    this.notifyPlugins("afterDatasetsDraw");
  }
  _drawDataset(t) {
    const e = this.ctx, i = {
      meta: t,
      index: t.index,
      cancelable: !0
    }, n = qo(this, t);
    this.notifyPlugins("beforeDatasetDraw", i) !== !1 && (n && ki(e, n), t.controller.draw(), n && Di(e), i.cancelable = !1, this.notifyPlugins("afterDatasetDraw", i));
  }
  isPointInArea(t) {
    return Pt(t, this.chartArea, this._minPadding);
  }
  getElementsAtEventForMode(t, e, i, n) {
    const o = Qc.modes[e];
    return typeof o == "function" ? o(this, t, i, n) : [];
  }
  getDatasetMeta(t) {
    const e = this.data.datasets[t], i = this._metasets;
    let n = i.filter((o) => o && o._dataset === e).pop();
    return n || (n = {
      type: null,
      data: [],
      dataset: null,
      controller: null,
      hidden: null,
      xAxisID: null,
      yAxisID: null,
      order: e && e.order || 0,
      index: t,
      _dataset: e,
      _parsed: [],
      _sorted: !1
    }, i.push(n)), n;
  }
  getContext() {
    return this.$context || (this.$context = Lt(null, {
      chart: this,
      type: "chart"
    }));
  }
  getVisibleDatasetCount() {
    return this.getSortedVisibleDatasetMetas().length;
  }
  isDatasetVisible(t) {
    const e = this.data.datasets[t];
    if (!e)
      return !1;
    const i = this.getDatasetMeta(t);
    return typeof i.hidden == "boolean" ? !i.hidden : !e.hidden;
  }
  setDatasetVisibility(t, e) {
    const i = this.getDatasetMeta(t);
    i.hidden = !e;
  }
  toggleDataVisibility(t) {
    this._hiddenIndices[t] = !this._hiddenIndices[t];
  }
  getDataVisibility(t) {
    return !this._hiddenIndices[t];
  }
  _updateVisibility(t, e, i) {
    const n = i ? "show" : "hide", o = this.getDatasetMeta(t), r = o.controller._resolveAnimations(void 0, n);
    Fe(e) ? (o.data[e].hidden = !i, this.update()) : (this.setDatasetVisibility(t, i), r.update(o, {
      visible: i
    }), this.update((a) => a.datasetIndex === t ? n : void 0));
  }
  hide(t, e) {
    this._updateVisibility(t, e, !1);
  }
  show(t, e) {
    this._updateVisibility(t, e, !0);
  }
  _destroyDatasetMeta(t) {
    const e = this._metasets[t];
    e && e.controller && e.controller._destroy(), delete this._metasets[t];
  }
  _stop() {
    let t, e;
    for (this.stop(), Mt.remove(this), t = 0, e = this.data.datasets.length; t < e; ++t)
      this._destroyDatasetMeta(t);
  }
  destroy() {
    this.notifyPlugins("beforeDestroy");
    const { canvas: t, ctx: e } = this;
    this._stop(), this.config.clearCache(), t && (this.unbindEvents(), es(t, e), this.platform.releaseContext(e), this.canvas = null, this.ctx = null), delete gi[this.id], this.notifyPlugins("afterDestroy");
  }
  toBase64Image(...t) {
    return this.canvas.toDataURL(...t);
  }
  bindEvents() {
    this.bindUserEvents(), this.options.responsive ? this.bindResponsiveEvents() : this.attached = !0;
  }
  bindUserEvents() {
    const t = this._listeners, e = this.platform, i = (o, r) => {
      e.addEventListener(this, o, r), t[o] = r;
    }, n = (o, r, a) => {
      o.offsetX = r, o.offsetY = a, this._eventHandler(o);
    };
    z(this.options.events, (o) => i(o, n));
  }
  bindResponsiveEvents() {
    this._responsiveListeners || (this._responsiveListeners = {});
    const t = this._responsiveListeners, e = this.platform, i = (c, l) => {
      e.addEventListener(this, c, l), t[c] = l;
    }, n = (c, l) => {
      t[c] && (e.removeEventListener(this, c, l), delete t[c]);
    }, o = (c, l) => {
      this.canvas && this.resize(c, l);
    };
    let r;
    const a = () => {
      n("attach", a), this.attached = !0, this.resize(), i("resize", o), i("detach", r);
    };
    r = () => {
      this.attached = !1, n("resize", o), this._stop(), this._resize(0, 0), i("attach", a);
    }, e.isAttached(this.canvas) ? a() : r();
  }
  unbindEvents() {
    z(this._listeners, (t, e) => {
      this.platform.removeEventListener(this, e, t);
    }), this._listeners = {}, z(this._responsiveListeners, (t, e) => {
      this.platform.removeEventListener(this, e, t);
    }), this._responsiveListeners = void 0;
  }
  updateHoverStyle(t, e, i) {
    const n = i ? "set" : "remove";
    let o, r, a, c;
    for (e === "dataset" && (o = this.getDatasetMeta(t[0].datasetIndex), o.controller["_" + n + "DatasetHoverStyle"]()), a = 0, c = t.length; a < c; ++a) {
      r = t[a];
      const l = r && this.getDatasetMeta(r.datasetIndex).controller;
      l && l[n + "HoverStyle"](r.element, r.datasetIndex, r.index);
    }
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(t) {
    const e = this._active || [], i = t.map(({ datasetIndex: o, index: r }) => {
      const a = this.getDatasetMeta(o);
      if (!a)
        throw new Error("No dataset found at index " + o);
      return {
        datasetIndex: o,
        element: a.data[r],
        index: r
      };
    });
    !bi(i, e) && (this._active = i, this._lastEvent = null, this._updateHoverStyles(i, e));
  }
  notifyPlugins(t, e, i) {
    return this._plugins.notify(this, t, e, i);
  }
  isPluginEnabled(t) {
    return this._plugins._cache.filter((e) => e.plugin.id === t).length === 1;
  }
  _updateHoverStyles(t, e, i) {
    const n = this.options.hover, o = (c, l) => c.filter((h) => !l.some((d) => h.datasetIndex === d.datasetIndex && h.index === d.index)), r = o(e, t), a = i ? t : o(t, e);
    r.length && this.updateHoverStyle(r, n.mode, !1), a.length && n.mode && this.updateHoverStyle(a, n.mode, !0);
  }
  _eventHandler(t, e) {
    const i = {
      event: t,
      replay: e,
      cancelable: !0,
      inChartArea: this.isPointInArea(t)
    }, n = (r) => (r.options.events || this.options.events).includes(t.native.type);
    if (this.notifyPlugins("beforeEvent", i, n) === !1)
      return;
    const o = this._handleEvent(t, e, i.inChartArea);
    return i.cancelable = !1, this.notifyPlugins("afterEvent", i, n), (o || i.changed) && this.render(), this;
  }
  _handleEvent(t, e, i) {
    const { _active: n = [], options: o } = this, r = e, a = this._getActiveElements(t, n, i, r), c = aa(t), l = th(t, this._lastEvent, i, c);
    i && (this._lastEvent = null, B(o.onHover, [
      t,
      a,
      this
    ], this), c && B(o.onClick, [
      t,
      a,
      this
    ], this));
    const h = !bi(a, n);
    return (h || e) && (this._active = a, this._updateHoverStyles(a, n, e)), this._lastEvent = l, h;
  }
  _getActiveElements(t, e, i, n) {
    if (t.type === "mouseout")
      return [];
    if (!i)
      return e;
    const o = this.options.hover;
    return this.getElementsAtEventForMode(t, o.mode, o, n);
  }
}
S(dt, "defaults", $), S(dt, "instances", gi), S(dt, "overrides", qt), S(dt, "registry", bt), S(dt, "version", Kl), S(dt, "getChart", Fs);
function Ls() {
  return z(dt.instances, (s) => s._plugins.invalidate());
}
function eh(s, t, e) {
  const { startAngle: i, x: n, y: o, outerRadius: r, innerRadius: a, options: c } = t, { borderWidth: l, borderJoinStyle: h } = c, d = Math.min(l / r, et(i - e));
  if (s.beginPath(), s.arc(n, o, r - l / 2, i + d / 2, e - d / 2), a > 0) {
    const u = Math.min(l / a, et(i - e));
    s.arc(n, o, a + l / 2, e - u / 2, i + u / 2, !0);
  } else {
    const u = Math.min(l / 2, r * et(i - e));
    if (h === "round")
      s.arc(n, o, u, e - F / 2, i + F / 2, !0);
    else if (h === "bevel") {
      const f = 2 * u * u, g = -f * Math.cos(e + F / 2) + n, p = -f * Math.sin(e + F / 2) + o, m = f * Math.cos(i + F / 2) + n, y = f * Math.sin(i + F / 2) + o;
      s.lineTo(g, p), s.lineTo(m, y);
    }
  }
  s.closePath(), s.moveTo(0, 0), s.rect(0, 0, s.canvas.width, s.canvas.height), s.clip("evenodd");
}
function ih(s, t, e) {
  const { startAngle: i, pixelMargin: n, x: o, y: r, outerRadius: a, innerRadius: c } = t;
  let l = n / a;
  s.beginPath(), s.arc(o, r, a, i - l, e + l), c > n ? (l = n / c, s.arc(o, r, c, e + l, i - l, !0)) : s.arc(o, r, n, e + q, i - q), s.closePath(), s.clip();
}
function nh(s) {
  return kn(s, [
    "outerStart",
    "outerEnd",
    "innerStart",
    "innerEnd"
  ]);
}
function sh(s, t, e, i) {
  const n = nh(s.options.borderRadius), o = (e - t) / 2, r = Math.min(o, i * t / 2), a = (c) => {
    const l = (e - Math.min(o, c)) * i / 2;
    return K(c, 0, Math.min(o, l));
  };
  return {
    outerStart: a(n.outerStart),
    outerEnd: a(n.outerEnd),
    innerStart: K(n.innerStart, 0, r),
    innerEnd: K(n.innerEnd, 0, r)
  };
}
function ee(s, t, e, i) {
  return {
    x: e + s * Math.cos(t),
    y: i + s * Math.sin(t)
  };
}
function _i(s, t, e, i, n, o) {
  const { x: r, y: a, startAngle: c, pixelMargin: l, innerRadius: h } = t, d = Math.max(t.outerRadius + i + e - l, 0), u = h > 0 ? h + i + e + l : 0;
  let f = 0;
  const g = n - c;
  if (i) {
    const N = h > 0 ? h - i : 0, H = d > 0 ? d - i : 0, X = (N + H) / 2, ft = X !== 0 ? g * X / (X + i) : g;
    f = (g - ft) / 2;
  }
  const p = Math.max(1e-3, g * d - e / F) / d, m = (g - p) / 2, y = c + m + f, b = n - m - f, { outerStart: x, outerEnd: w, innerStart: v, innerEnd: M } = sh(t, u, d, b - y), _ = d - x, C = d - w, A = y + x / _, T = b - w / C, k = u + v, E = u + M, Q = y + v / k, ct = b - M / E;
  if (s.beginPath(), o) {
    const N = (A + T) / 2;
    if (s.arc(r, a, d, A, N), s.arc(r, a, d, N, T), w > 0) {
      const Z = ee(C, T, r, a);
      s.arc(Z.x, Z.y, w, T, b + q);
    }
    const H = ee(E, b, r, a);
    if (s.lineTo(H.x, H.y), M > 0) {
      const Z = ee(E, ct, r, a);
      s.arc(Z.x, Z.y, M, b + q, ct + Math.PI);
    }
    const X = (b - M / u + (y + v / u)) / 2;
    if (s.arc(r, a, u, b - M / u, X, !0), s.arc(r, a, u, X, y + v / u, !0), v > 0) {
      const Z = ee(k, Q, r, a);
      s.arc(Z.x, Z.y, v, Q + Math.PI, y - q);
    }
    const ft = ee(_, y, r, a);
    if (s.lineTo(ft.x, ft.y), x > 0) {
      const Z = ee(_, A, r, a);
      s.arc(Z.x, Z.y, x, y - q, A);
    }
  } else {
    s.moveTo(r, a);
    const N = Math.cos(A) * d + r, H = Math.sin(A) * d + a;
    s.lineTo(N, H);
    const X = Math.cos(T) * d + r, ft = Math.sin(T) * d + a;
    s.lineTo(X, ft);
  }
  s.closePath();
}
function oh(s, t, e, i, n) {
  const { fullCircles: o, startAngle: r, circumference: a } = t;
  let c = t.endAngle;
  if (o) {
    _i(s, t, e, i, c, n);
    for (let l = 0; l < o; ++l)
      s.fill();
    isNaN(a) || (c = r + (a % W || W));
  }
  return _i(s, t, e, i, c, n), s.fill(), c;
}
function rh(s, t, e, i, n) {
  const { fullCircles: o, startAngle: r, circumference: a, options: c } = t, { borderWidth: l, borderJoinStyle: h, borderDash: d, borderDashOffset: u, borderRadius: f } = c, g = c.borderAlign === "inner";
  if (!l)
    return;
  s.setLineDash(d || []), s.lineDashOffset = u, g ? (s.lineWidth = l * 2, s.lineJoin = h || "round") : (s.lineWidth = l, s.lineJoin = h || "bevel");
  let p = t.endAngle;
  if (o) {
    _i(s, t, e, i, p, n);
    for (let m = 0; m < o; ++m)
      s.stroke();
    isNaN(a) || (p = r + (a % W || W));
  }
  g && ih(s, t, p), c.selfJoin && p - r >= F && f === 0 && h !== "miter" && eh(s, t, p), o || (_i(s, t, e, i, p, n), s.stroke());
}
class Se extends mt {
  constructor(e) {
    super();
    S(this, "circumference");
    S(this, "endAngle");
    S(this, "fullCircles");
    S(this, "innerRadius");
    S(this, "outerRadius");
    S(this, "pixelMargin");
    S(this, "startAngle");
    this.options = void 0, this.circumference = void 0, this.startAngle = void 0, this.endAngle = void 0, this.innerRadius = void 0, this.outerRadius = void 0, this.pixelMargin = 0, this.fullCircles = 0, e && Object.assign(this, e);
  }
  inRange(e, i, n) {
    const o = this.getProps([
      "x",
      "y"
    ], n), { angle: r, distance: a } = Po(o, {
      x: e,
      y: i
    }), { startAngle: c, endAngle: l, innerRadius: h, outerRadius: d, circumference: u } = this.getProps([
      "startAngle",
      "endAngle",
      "innerRadius",
      "outerRadius",
      "circumference"
    ], n), f = (this.options.spacing + this.options.borderWidth) / 2, g = P(u, l - c), p = Le(r, c, l) && c !== l, m = g >= W || p, y = Ct(a, h + f, d + f);
    return m && y;
  }
  getCenterPoint(e) {
    const { x: i, y: n, startAngle: o, endAngle: r, innerRadius: a, outerRadius: c } = this.getProps([
      "x",
      "y",
      "startAngle",
      "endAngle",
      "innerRadius",
      "outerRadius"
    ], e), { offset: l, spacing: h } = this.options, d = (o + r) / 2, u = (a + c + h + l) / 2;
    return {
      x: i + Math.cos(d) * u,
      y: n + Math.sin(d) * u
    };
  }
  tooltipPosition(e) {
    return this.getCenterPoint(e);
  }
  draw(e) {
    const { options: i, circumference: n } = this, o = (i.offset || 0) / 4, r = (i.spacing || 0) / 2, a = i.circular;
    if (this.pixelMargin = i.borderAlign === "inner" ? 0.33 : 0, this.fullCircles = n > W ? Math.floor(n / W) : 0, n === 0 || this.innerRadius < 0 || this.outerRadius < 0)
      return;
    e.save();
    const c = (this.startAngle + this.endAngle) / 2;
    e.translate(Math.cos(c) * o, Math.sin(c) * o);
    const l = 1 - Math.sin(Math.min(F, n || 0)), h = o * l;
    e.fillStyle = i.backgroundColor, e.strokeStyle = i.borderColor, oh(e, this, h, r, a), rh(e, this, h, r, a), e.restore();
  }
}
S(Se, "id", "arc"), S(Se, "defaults", {
  borderAlign: "center",
  borderColor: "#fff",
  borderDash: [],
  borderDashOffset: 0,
  borderJoinStyle: void 0,
  borderRadius: 0,
  borderWidth: 2,
  offset: 0,
  spacing: 0,
  angle: void 0,
  circular: !0,
  selfJoin: !1
}), S(Se, "defaultRoutes", {
  backgroundColor: "backgroundColor"
}), S(Se, "descriptors", {
  _scriptable: !0,
  _indexable: (e) => e !== "borderDash"
});
function ar(s, t, e = t) {
  s.lineCap = P(e.borderCapStyle, t.borderCapStyle), s.setLineDash(P(e.borderDash, t.borderDash)), s.lineDashOffset = P(e.borderDashOffset, t.borderDashOffset), s.lineJoin = P(e.borderJoinStyle, t.borderJoinStyle), s.lineWidth = P(e.borderWidth, t.borderWidth), s.strokeStyle = P(e.borderColor, t.borderColor);
}
function ah(s, t, e) {
  s.lineTo(e.x, e.y);
}
function ch(s) {
  return s.stepped ? Da : s.tension || s.cubicInterpolationMode === "monotone" ? Ia : ah;
}
function cr(s, t, e = {}) {
  const i = s.length, { start: n = 0, end: o = i - 1 } = e, { start: r, end: a } = t, c = Math.max(n, r), l = Math.min(o, a), h = n < r && o < r || n > a && o > a;
  return {
    count: i,
    start: c,
    loop: t.loop,
    ilen: l < c && !h ? i + l - c : l - c
  };
}
function lh(s, t, e, i) {
  const { points: n, options: o } = t, { count: r, start: a, loop: c, ilen: l } = cr(n, e, i), h = ch(o);
  let { move: d = !0, reverse: u } = i || {}, f, g, p;
  for (f = 0; f <= l; ++f)
    g = n[(a + (u ? l - f : f)) % r], !g.skip && (d ? (s.moveTo(g.x, g.y), d = !1) : h(s, p, g, u, o.stepped), p = g);
  return c && (g = n[(a + (u ? l : 0)) % r], h(s, p, g, u, o.stepped)), !!c;
}
function hh(s, t, e, i) {
  const n = t.points, { count: o, start: r, ilen: a } = cr(n, e, i), { move: c = !0, reverse: l } = i || {};
  let h = 0, d = 0, u, f, g, p, m, y;
  const b = (w) => (r + (l ? a - w : w)) % o, x = () => {
    p !== m && (s.lineTo(h, m), s.lineTo(h, p), s.lineTo(h, y));
  };
  for (c && (f = n[b(0)], s.moveTo(f.x, f.y)), u = 0; u <= a; ++u) {
    if (f = n[b(u)], f.skip)
      continue;
    const w = f.x, v = f.y, M = w | 0;
    M === g ? (v < p ? p = v : v > m && (m = v), h = (d * h + w) / ++d) : (x(), s.lineTo(w, v), g = M, d = 0, p = m = v), y = v;
  }
  x();
}
function ln(s) {
  const t = s.options, e = t.borderDash && t.borderDash.length;
  return !s._decimated && !s._loop && !t.tension && t.cubicInterpolationMode !== "monotone" && !t.stepped && !e ? hh : lh;
}
function dh(s) {
  return s.stepped ? lc : s.tension || s.cubicInterpolationMode === "monotone" ? hc : jt;
}
function uh(s, t, e, i) {
  let n = t._path;
  n || (n = t._path = new Path2D(), t.path(n, e, i) && n.closePath()), ar(s, t.options), s.stroke(n);
}
function fh(s, t, e, i) {
  const { segments: n, options: o } = t, r = ln(t);
  for (const a of n)
    ar(s, o, a.style), s.beginPath(), r(s, t, a, {
      start: e,
      end: e + i - 1
    }) && s.closePath(), s.stroke();
}
const gh = typeof Path2D == "function";
function ph(s, t, e, i) {
  gh && !t.options.segment ? uh(s, t, e, i) : fh(s, t, e, i);
}
class Dt extends mt {
  constructor(t) {
    super(), this.animated = !0, this.options = void 0, this._chart = void 0, this._loop = void 0, this._fullLoop = void 0, this._path = void 0, this._points = void 0, this._segments = void 0, this._decimated = !1, this._pointsUpdated = !1, this._datasetIndex = void 0, t && Object.assign(this, t);
  }
  updateControlPoints(t, e) {
    const i = this.options;
    if ((i.tension || i.cubicInterpolationMode === "monotone") && !i.stepped && !this._pointsUpdated) {
      const n = i.spanGaps ? this._loop : this._fullLoop;
      ec(this._points, i, t, n, e), this._pointsUpdated = !0;
    }
  }
  set points(t) {
    this._points = t, delete this._segments, delete this._path, this._pointsUpdated = !1;
  }
  get points() {
    return this._points;
  }
  get segments() {
    return this._segments || (this._segments = mc(this, this.options.segment));
  }
  first() {
    const t = this.segments, e = this.points;
    return t.length && e[t[0].start];
  }
  last() {
    const t = this.segments, e = this.points, i = t.length;
    return i && e[t[i - 1].end];
  }
  interpolate(t, e) {
    const i = this.options, n = t[e], o = this.points, r = Uo(this, {
      property: e,
      start: n,
      end: n
    });
    if (!r.length)
      return;
    const a = [], c = dh(i);
    let l, h;
    for (l = 0, h = r.length; l < h; ++l) {
      const { start: d, end: u } = r[l], f = o[d], g = o[u];
      if (f === g) {
        a.push(f);
        continue;
      }
      const p = Math.abs((n - f[e]) / (g[e] - f[e])), m = c(f, g, p, i.stepped);
      m[e] = t[e], a.push(m);
    }
    return a.length === 1 ? a[0] : a;
  }
  pathSegment(t, e, i) {
    return ln(this)(t, this, e, i);
  }
  path(t, e, i) {
    const n = this.segments, o = ln(this);
    let r = this._loop;
    e = e || 0, i = i || this.points.length - e;
    for (const a of n)
      r &= o(t, this, a, {
        start: e,
        end: e + i - 1
      });
    return !!r;
  }
  draw(t, e, i, n) {
    const o = this.options || {};
    (this.points || []).length && o.borderWidth && (t.save(), ph(t, this, i, n), t.restore()), this.animated && (this._pointsUpdated = !1, this._path = void 0);
  }
}
S(Dt, "id", "line"), S(Dt, "defaults", {
  borderCapStyle: "butt",
  borderDash: [],
  borderDashOffset: 0,
  borderJoinStyle: "miter",
  borderWidth: 3,
  capBezierPoints: !0,
  cubicInterpolationMode: "default",
  fill: !1,
  spanGaps: !1,
  stepped: !1,
  tension: 0
}), S(Dt, "defaultRoutes", {
  backgroundColor: "backgroundColor",
  borderColor: "borderColor"
}), S(Dt, "descriptors", {
  _scriptable: !0,
  _indexable: (t) => t !== "borderDash" && t !== "fill"
});
function zs(s, t, e, i) {
  const n = s.options, { [e]: o } = s.getProps([
    e
  ], i);
  return Math.abs(t - o) < n.radius + n.hitRadius;
}
class pi extends mt {
  constructor(e) {
    super();
    S(this, "parsed");
    S(this, "skip");
    S(this, "stop");
    this.options = void 0, this.parsed = void 0, this.skip = void 0, this.stop = void 0, e && Object.assign(this, e);
  }
  inRange(e, i, n) {
    const o = this.options, { x: r, y: a } = this.getProps([
      "x",
      "y"
    ], n);
    return Math.pow(e - r, 2) + Math.pow(i - a, 2) < Math.pow(o.hitRadius + o.radius, 2);
  }
  inXRange(e, i) {
    return zs(this, e, "x", i);
  }
  inYRange(e, i) {
    return zs(this, e, "y", i);
  }
  getCenterPoint(e) {
    const { x: i, y: n } = this.getProps([
      "x",
      "y"
    ], e);
    return {
      x: i,
      y: n
    };
  }
  size(e) {
    e = e || this.options || {};
    let i = e.radius || 0;
    i = Math.max(i, i && e.hoverRadius || 0);
    const n = i && e.borderWidth || 0;
    return (i + n) * 2;
  }
  draw(e, i) {
    const n = this.options;
    this.skip || n.radius < 0.1 || !Pt(this, i, this.size(n) / 2) || (e.strokeStyle = n.borderColor, e.lineWidth = n.borderWidth, e.fillStyle = n.backgroundColor, on(e, n, this.x, this.y));
  }
  getRange() {
    const e = this.options || {};
    return e.radius + e.hitRadius;
  }
}
S(pi, "id", "point"), /**
* @type {any}
*/
S(pi, "defaults", {
  borderWidth: 1,
  hitRadius: 1,
  hoverBorderWidth: 1,
  hoverRadius: 4,
  pointStyle: "circle",
  radius: 3,
  rotation: 0
}), /**
* @type {any}
*/
S(pi, "defaultRoutes", {
  backgroundColor: "backgroundColor",
  borderColor: "borderColor"
});
function lr(s, t) {
  const { x: e, y: i, base: n, width: o, height: r } = s.getProps([
    "x",
    "y",
    "base",
    "width",
    "height"
  ], t);
  let a, c, l, h, d;
  return s.horizontal ? (d = r / 2, a = Math.min(e, n), c = Math.max(e, n), l = i - d, h = i + d) : (d = o / 2, a = e - d, c = e + d, l = Math.min(i, n), h = Math.max(i, n)), {
    left: a,
    top: l,
    right: c,
    bottom: h
  };
}
function It(s, t, e, i) {
  return s ? 0 : K(t, e, i);
}
function mh(s, t, e) {
  const i = s.options.borderWidth, n = s.borderSkipped, o = Lo(i);
  return {
    t: It(n.top, o.top, 0, e),
    r: It(n.right, o.right, 0, t),
    b: It(n.bottom, o.bottom, 0, e),
    l: It(n.left, o.left, 0, t)
  };
}
function yh(s, t, e) {
  const { enableBorderRadius: i } = s.getProps([
    "enableBorderRadius"
  ]), n = s.options.borderRadius, o = Xt(n), r = Math.min(t, e), a = s.borderSkipped, c = i || I(n);
  return {
    topLeft: It(!c || a.top || a.left, o.topLeft, 0, r),
    topRight: It(!c || a.top || a.right, o.topRight, 0, r),
    bottomLeft: It(!c || a.bottom || a.left, o.bottomLeft, 0, r),
    bottomRight: It(!c || a.bottom || a.right, o.bottomRight, 0, r)
  };
}
function bh(s) {
  const t = lr(s), e = t.right - t.left, i = t.bottom - t.top, n = mh(s, e / 2, i / 2), o = yh(s, e / 2, i / 2);
  return {
    outer: {
      x: t.left,
      y: t.top,
      w: e,
      h: i,
      radius: o
    },
    inner: {
      x: t.left + n.l,
      y: t.top + n.t,
      w: e - n.l - n.r,
      h: i - n.t - n.b,
      radius: {
        topLeft: Math.max(0, o.topLeft - Math.max(n.t, n.l)),
        topRight: Math.max(0, o.topRight - Math.max(n.t, n.r)),
        bottomLeft: Math.max(0, o.bottomLeft - Math.max(n.b, n.l)),
        bottomRight: Math.max(0, o.bottomRight - Math.max(n.b, n.r))
      }
    }
  };
}
function Ui(s, t, e, i) {
  const n = t === null, o = e === null, a = s && !(n && o) && lr(s, i);
  return a && (n || Ct(t, a.left, a.right)) && (o || Ct(e, a.top, a.bottom));
}
function xh(s) {
  return s.topLeft || s.topRight || s.bottomLeft || s.bottomRight;
}
function wh(s, t) {
  s.rect(t.x, t.y, t.w, t.h);
}
function qi(s, t, e = {}) {
  const i = s.x !== e.x ? -t : 0, n = s.y !== e.y ? -t : 0, o = (s.x + s.w !== e.x + e.w ? t : 0) - i, r = (s.y + s.h !== e.y + e.h ? t : 0) - n;
  return {
    x: s.x + i,
    y: s.y + n,
    w: s.w + o,
    h: s.h + r,
    radius: s.radius
  };
}
class mi extends mt {
  constructor(t) {
    super(), this.options = void 0, this.horizontal = void 0, this.base = void 0, this.width = void 0, this.height = void 0, this.inflateAmount = void 0, t && Object.assign(this, t);
  }
  draw(t) {
    const { inflateAmount: e, options: { borderColor: i, backgroundColor: n } } = this, { inner: o, outer: r } = bh(this), a = xh(r.radius) ? ze : wh;
    t.save(), (r.w !== o.w || r.h !== o.h) && (t.beginPath(), a(t, qi(r, e, o)), t.clip(), a(t, qi(o, -e, r)), t.fillStyle = i, t.fill("evenodd")), t.beginPath(), a(t, qi(o, e)), t.fillStyle = n, t.fill(), t.restore();
  }
  inRange(t, e, i) {
    return Ui(this, t, e, i);
  }
  inXRange(t, e) {
    return Ui(this, t, null, e);
  }
  inYRange(t, e) {
    return Ui(this, null, t, e);
  }
  getCenterPoint(t) {
    const { x: e, y: i, base: n, horizontal: o } = this.getProps([
      "x",
      "y",
      "base",
      "horizontal"
    ], t);
    return {
      x: o ? (e + n) / 2 : e,
      y: o ? i : (i + n) / 2
    };
  }
  getRange(t) {
    return t === "x" ? this.width / 2 : this.height / 2;
  }
}
S(mi, "id", "bar"), S(mi, "defaults", {
  borderSkipped: "start",
  borderWidth: 0,
  borderRadius: 0,
  inflateAmount: "auto",
  pointStyle: void 0
}), S(mi, "defaultRoutes", {
  backgroundColor: "backgroundColor",
  borderColor: "borderColor"
});
var vh = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcElement: Se,
  BarElement: mi,
  LineElement: Dt,
  PointElement: pi
});
const hn = [
  "rgb(54, 162, 235)",
  "rgb(255, 99, 132)",
  "rgb(255, 159, 64)",
  "rgb(255, 205, 86)",
  "rgb(75, 192, 192)",
  "rgb(153, 102, 255)",
  "rgb(201, 203, 207)"
  // grey
], Ns = /* @__PURE__ */ hn.map((s) => s.replace("rgb(", "rgba(").replace(")", ", 0.5)"));
function hr(s) {
  return hn[s % hn.length];
}
function dr(s) {
  return Ns[s % Ns.length];
}
function Mh(s, t) {
  return s.borderColor = hr(t), s.backgroundColor = dr(t), ++t;
}
function Sh(s, t) {
  return s.backgroundColor = s.data.map(() => hr(t++)), t;
}
function _h(s, t) {
  return s.backgroundColor = s.data.map(() => dr(t++)), t;
}
function Ch(s) {
  let t = 0;
  return (e, i) => {
    const n = s.getDatasetMeta(i).controller;
    n instanceof Yt ? t = Sh(e, t) : n instanceof Ee ? t = _h(e, t) : n && (t = Mh(e, t));
  };
}
function Bs(s) {
  let t;
  for (t in s)
    if (s[t].borderColor || s[t].backgroundColor)
      return !0;
  return !1;
}
function Ah(s) {
  return s && (s.borderColor || s.backgroundColor);
}
function Ph() {
  return $.borderColor !== "rgba(0,0,0,0.1)" || $.backgroundColor !== "rgba(0,0,0,0.1)";
}
var Th = {
  id: "colors",
  defaults: {
    enabled: !0,
    forceOverride: !1
  },
  beforeLayout(s, t, e) {
    if (!e.enabled)
      return;
    const { data: { datasets: i }, options: n } = s.config, { elements: o } = n, r = Bs(i) || Ah(n) || o && Bs(o) || Ph();
    if (!e.forceOverride && r)
      return;
    const a = Ch(s);
    i.forEach(a);
  }
};
function kh(s, t, e, i, n) {
  const o = n.samples || i;
  if (o >= e)
    return s.slice(t, t + e);
  const r = [], a = (e - 2) / (o - 2);
  let c = 0;
  const l = t + e - 1;
  let h = t, d, u, f, g, p;
  for (r[c++] = s[h], d = 0; d < o - 2; d++) {
    let m = 0, y = 0, b;
    const x = Math.floor((d + 1) * a) + 1 + t, w = Math.min(Math.floor((d + 2) * a) + 1, e) + t, v = w - x;
    for (b = x; b < w; b++)
      m += s[b].x, y += s[b].y;
    m /= v, y /= v;
    const M = Math.floor(d * a) + 1 + t, _ = Math.min(Math.floor((d + 1) * a) + 1, e) + t, { x: C, y: A } = s[h];
    for (f = g = -1, b = M; b < _; b++)
      g = 0.5 * Math.abs((C - m) * (s[b].y - A) - (C - s[b].x) * (y - A)), g > f && (f = g, u = s[b], p = b);
    r[c++] = u, h = p;
  }
  return r[c++] = s[l], r;
}
function Dh(s, t, e, i) {
  let n = 0, o = 0, r, a, c, l, h, d, u, f, g, p;
  const m = [], y = t + e - 1, b = s[t].x, w = s[y].x - b;
  for (r = t; r < t + e; ++r) {
    a = s[r], c = (a.x - b) / w * i, l = a.y;
    const v = c | 0;
    if (v === h)
      l < g ? (g = l, d = r) : l > p && (p = l, u = r), n = (o * n + a.x) / ++o;
    else {
      const M = r - 1;
      if (!D(d) && !D(u)) {
        const _ = Math.min(d, u), C = Math.max(d, u);
        _ !== f && _ !== M && m.push({
          ...s[_],
          x: n
        }), C !== f && C !== M && m.push({
          ...s[C],
          x: n
        });
      }
      r > 0 && M !== f && m.push(s[M]), m.push(a), h = v, o = 0, g = p = l, d = u = f = r;
    }
  }
  return m;
}
function ur(s) {
  if (s._decimated) {
    const t = s._data;
    delete s._decimated, delete s._data, Object.defineProperty(s, "data", {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: t
    });
  }
}
function Vs(s) {
  s.data.datasets.forEach((t) => {
    ur(t);
  });
}
function Ih(s, t) {
  const e = t.length;
  let i = 0, n;
  const { iScale: o } = s, { min: r, max: a, minDefined: c, maxDefined: l } = o.getUserBounds();
  return c && (i = K(At(t, o.axis, r).lo, 0, e - 1)), l ? n = K(At(t, o.axis, a).hi + 1, i, e) - i : n = e - i, {
    start: i,
    count: n
  };
}
var Eh = {
  id: "decimation",
  defaults: {
    algorithm: "min-max",
    enabled: !1
  },
  beforeElementsUpdate: (s, t, e) => {
    if (!e.enabled) {
      Vs(s);
      return;
    }
    const i = s.width;
    s.data.datasets.forEach((n, o) => {
      const { _data: r, indexAxis: a } = n, c = s.getDatasetMeta(o), l = r || n.data;
      if (ve([
        a,
        s.options.indexAxis
      ]) === "y" || !c.controller.supportsDecimation)
        return;
      const h = s.scales[c.xAxisID];
      if (h.type !== "linear" && h.type !== "time" || s.options.parsing)
        return;
      let { start: d, count: u } = Ih(c, l);
      const f = e.threshold || 4 * i;
      if (u <= f) {
        ur(n);
        return;
      }
      D(r) && (n._data = l, delete n.data, Object.defineProperty(n, "data", {
        configurable: !0,
        enumerable: !0,
        get: function() {
          return this._decimated;
        },
        set: function(p) {
          this._data = p;
        }
      }));
      let g;
      switch (e.algorithm) {
        case "lttb":
          g = kh(l, d, u, i, e);
          break;
        case "min-max":
          g = Dh(l, d, u, i);
          break;
        default:
          throw new Error(`Unsupported decimation algorithm '${e.algorithm}'`);
      }
      n._decimated = g;
    });
  },
  destroy(s) {
    Vs(s);
  }
};
function Oh(s, t, e) {
  const i = s.segments, n = s.points, o = t.points, r = [];
  for (const a of i) {
    let { start: c, end: l } = a;
    l = Ei(c, l, n);
    const h = dn(e, n[c], n[l], a.loop);
    if (!t.segments) {
      r.push({
        source: a,
        target: h,
        start: n[c],
        end: n[l]
      });
      continue;
    }
    const d = Uo(t, h);
    for (const u of d) {
      const f = dn(e, o[u.start], o[u.end], u.loop), g = Xo(a, n, f);
      for (const p of g)
        r.push({
          source: p,
          target: u,
          start: {
            [e]: Ws(h, f, "start", Math.max)
          },
          end: {
            [e]: Ws(h, f, "end", Math.min)
          }
        });
    }
  }
  return r;
}
function dn(s, t, e, i) {
  if (i)
    return;
  let n = t[s], o = e[s];
  return s === "angle" && (n = et(n), o = et(o)), {
    property: s,
    start: n,
    end: o
  };
}
function Rh(s, t) {
  const { x: e = null, y: i = null } = s || {}, n = t.points, o = [];
  return t.segments.forEach(({ start: r, end: a }) => {
    a = Ei(r, a, n);
    const c = n[r], l = n[a];
    i !== null ? (o.push({
      x: c.x,
      y: i
    }), o.push({
      x: l.x,
      y: i
    })) : e !== null && (o.push({
      x: e,
      y: c.y
    }), o.push({
      x: e,
      y: l.y
    }));
  }), o;
}
function Ei(s, t, e) {
  for (; t > s; t--) {
    const i = e[t];
    if (!isNaN(i.x) && !isNaN(i.y))
      break;
  }
  return t;
}
function Ws(s, t, e, i) {
  return s && t ? i(s[e], t[e]) : s ? s[e] : t ? t[e] : 0;
}
function fr(s, t) {
  let e = [], i = !1;
  return V(s) ? (i = !0, e = s) : e = Rh(s, t), e.length ? new Dt({
    points: e,
    options: {
      tension: 0
    },
    _loop: i,
    _fullLoop: i
  }) : null;
}
function Hs(s) {
  return s && s.fill !== !1;
}
function Fh(s, t, e) {
  let n = s[t].fill;
  const o = [
    t
  ];
  let r;
  if (!e)
    return n;
  for (; n !== !1 && o.indexOf(n) === -1; ) {
    if (!Y(n))
      return n;
    if (r = s[n], !r)
      return !1;
    if (r.visible)
      return n;
    o.push(n), n = r.fill;
  }
  return !1;
}
function Lh(s, t, e) {
  const i = Vh(s);
  if (I(i))
    return isNaN(i.value) ? !1 : i;
  let n = parseFloat(i);
  return Y(n) && Math.floor(n) === n ? zh(i[0], t, n, e) : [
    "origin",
    "start",
    "end",
    "stack",
    "shape"
  ].indexOf(i) >= 0 && i;
}
function zh(s, t, e, i) {
  return (s === "-" || s === "+") && (e = t + e), e === t || e < 0 || e >= i ? !1 : e;
}
function Nh(s, t) {
  let e = null;
  return s === "start" ? e = t.bottom : s === "end" ? e = t.top : I(s) ? e = t.getPixelForValue(s.value) : t.getBasePixel && (e = t.getBasePixel()), e;
}
function Bh(s, t, e) {
  let i;
  return s === "start" ? i = e : s === "end" ? i = t.options.reverse ? t.min : t.max : I(s) ? i = s.value : i = t.getBaseValue(), i;
}
function Vh(s) {
  const t = s.options, e = t.fill;
  let i = P(e && e.target, e);
  return i === void 0 && (i = !!t.backgroundColor), i === !1 || i === null ? !1 : i === !0 ? "origin" : i;
}
function Wh(s) {
  const { scale: t, index: e, line: i } = s, n = [], o = i.segments, r = i.points, a = Hh(t, e);
  a.push(fr({
    x: null,
    y: t.bottom
  }, i));
  for (let c = 0; c < o.length; c++) {
    const l = o[c];
    for (let h = l.start; h <= l.end; h++)
      $h(n, r[h], a);
  }
  return new Dt({
    points: n,
    options: {}
  });
}
function Hh(s, t) {
  const e = [], i = s.getMatchingVisibleMetas("line");
  for (let n = 0; n < i.length; n++) {
    const o = i[n];
    if (o.index === t)
      break;
    o.hidden || e.unshift(o.dataset);
  }
  return e;
}
function $h(s, t, e) {
  const i = [];
  for (let n = 0; n < e.length; n++) {
    const o = e[n], { first: r, last: a, point: c } = jh(o, t, "x");
    if (!(!c || r && a)) {
      if (r)
        i.unshift(c);
      else if (s.push(c), !a)
        break;
    }
  }
  s.push(...i);
}
function jh(s, t, e) {
  const i = s.interpolate(t, e);
  if (!i)
    return {};
  const n = i[e], o = s.segments, r = s.points;
  let a = !1, c = !1;
  for (let l = 0; l < o.length; l++) {
    const h = o[l], d = r[h.start][e], u = r[h.end][e];
    if (Ct(n, d, u)) {
      a = n === d, c = n === u;
      break;
    }
  }
  return {
    first: a,
    last: c,
    point: i
  };
}
class gr {
  constructor(t) {
    this.x = t.x, this.y = t.y, this.radius = t.radius;
  }
  pathSegment(t, e, i) {
    const { x: n, y: o, radius: r } = this;
    return e = e || {
      start: 0,
      end: W
    }, t.arc(n, o, r, e.end, e.start, !0), !i.bounds;
  }
  interpolate(t) {
    const { x: e, y: i, radius: n } = this, o = t.angle;
    return {
      x: e + Math.cos(o) * n,
      y: i + Math.sin(o) * n,
      angle: o
    };
  }
}
function Yh(s) {
  const { chart: t, fill: e, line: i } = s;
  if (Y(e))
    return Xh(t, e);
  if (e === "stack")
    return Wh(s);
  if (e === "shape")
    return !0;
  const n = Uh(s);
  return n instanceof gr ? n : fr(n, i);
}
function Xh(s, t) {
  const e = s.getDatasetMeta(t);
  return e && s.isDatasetVisible(t) ? e.dataset : null;
}
function Uh(s) {
  return (s.scale || {}).getPointPositionForValue ? Gh(s) : qh(s);
}
function qh(s) {
  const { scale: t = {}, fill: e } = s, i = Nh(e, t);
  if (Y(i)) {
    const n = t.isHorizontal();
    return {
      x: n ? i : null,
      y: n ? null : i
    };
  }
  return null;
}
function Gh(s) {
  const { scale: t, fill: e } = s, i = t.options, n = t.getLabels().length, o = i.reverse ? t.max : t.min, r = Bh(e, t, o), a = [];
  if (i.grid.circular) {
    const c = t.getPointPositionForValue(0, o);
    return new gr({
      x: c.x,
      y: c.y,
      radius: t.getDistanceFromCenterForValue(r)
    });
  }
  for (let c = 0; c < n; ++c)
    a.push(t.getPointPositionForValue(c, r));
  return a;
}
function Gi(s, t, e) {
  const i = Yh(t), { chart: n, index: o, line: r, scale: a, axis: c } = t, l = r.options, h = l.fill, d = l.backgroundColor, { above: u = d, below: f = d } = h || {}, g = n.getDatasetMeta(o), p = qo(n, g);
  i && r.points.length && (ki(s, e), Kh(s, {
    line: r,
    target: i,
    above: u,
    below: f,
    area: e,
    scale: a,
    axis: c,
    clip: p
  }), Di(s));
}
function Kh(s, t) {
  const { line: e, target: i, above: n, below: o, area: r, scale: a, clip: c } = t, l = e._loop ? "angle" : t.axis;
  s.save();
  let h = o;
  o !== n && (l === "x" ? ($s(s, i, r.top), Ki(s, {
    line: e,
    target: i,
    color: n,
    scale: a,
    property: l,
    clip: c
  }), s.restore(), s.save(), $s(s, i, r.bottom)) : l === "y" && (js(s, i, r.left), Ki(s, {
    line: e,
    target: i,
    color: o,
    scale: a,
    property: l,
    clip: c
  }), s.restore(), s.save(), js(s, i, r.right), h = n)), Ki(s, {
    line: e,
    target: i,
    color: h,
    scale: a,
    property: l,
    clip: c
  }), s.restore();
}
function $s(s, t, e) {
  const { segments: i, points: n } = t;
  let o = !0, r = !1;
  s.beginPath();
  for (const a of i) {
    const { start: c, end: l } = a, h = n[c], d = n[Ei(c, l, n)];
    o ? (s.moveTo(h.x, h.y), o = !1) : (s.lineTo(h.x, e), s.lineTo(h.x, h.y)), r = !!t.pathSegment(s, a, {
      move: r
    }), r ? s.closePath() : s.lineTo(d.x, e);
  }
  s.lineTo(t.first().x, e), s.closePath(), s.clip();
}
function js(s, t, e) {
  const { segments: i, points: n } = t;
  let o = !0, r = !1;
  s.beginPath();
  for (const a of i) {
    const { start: c, end: l } = a, h = n[c], d = n[Ei(c, l, n)];
    o ? (s.moveTo(h.x, h.y), o = !1) : (s.lineTo(e, h.y), s.lineTo(h.x, h.y)), r = !!t.pathSegment(s, a, {
      move: r
    }), r ? s.closePath() : s.lineTo(e, d.y);
  }
  s.lineTo(e, t.first().y), s.closePath(), s.clip();
}
function Ki(s, t) {
  const { line: e, target: i, property: n, color: o, scale: r, clip: a } = t, c = Oh(e, i, n);
  for (const { source: l, target: h, start: d, end: u } of c) {
    const { style: { backgroundColor: f = o } = {} } = l, g = i !== !0;
    s.save(), s.fillStyle = f, Qh(s, r, a, g && dn(n, d, u)), s.beginPath();
    const p = !!e.pathSegment(s, l);
    let m;
    if (g) {
      p ? s.closePath() : Ys(s, i, u, n);
      const y = !!i.pathSegment(s, h, {
        move: p,
        reverse: !0
      });
      m = p && y, m || Ys(s, i, d, n);
    }
    s.closePath(), s.fill(m ? "evenodd" : "nonzero"), s.restore();
  }
}
function Qh(s, t, e, i) {
  const n = t.chart.chartArea, { property: o, start: r, end: a } = i || {};
  if (o === "x" || o === "y") {
    let c, l, h, d;
    o === "x" ? (c = r, l = n.top, h = a, d = n.bottom) : (c = n.left, l = r, h = n.right, d = a), s.beginPath(), e && (c = Math.max(c, e.left), h = Math.min(h, e.right), l = Math.max(l, e.top), d = Math.min(d, e.bottom)), s.rect(c, l, h - c, d - l), s.clip();
  }
}
function Ys(s, t, e, i) {
  const n = t.interpolate(e, i);
  n && s.lineTo(n.x, n.y);
}
var Jh = {
  id: "filler",
  afterDatasetsUpdate(s, t, e) {
    const i = (s.data.datasets || []).length, n = [];
    let o, r, a, c;
    for (r = 0; r < i; ++r)
      o = s.getDatasetMeta(r), a = o.dataset, c = null, a && a.options && a instanceof Dt && (c = {
        visible: s.isDatasetVisible(r),
        index: r,
        fill: Lh(a, r, i),
        chart: s,
        axis: o.controller.options.indexAxis,
        scale: o.vScale,
        line: a
      }), o.$filler = c, n.push(c);
    for (r = 0; r < i; ++r)
      c = n[r], !(!c || c.fill === !1) && (c.fill = Fh(n, r, e.propagate));
  },
  beforeDraw(s, t, e) {
    const i = e.drawTime === "beforeDraw", n = s.getSortedVisibleDatasetMetas(), o = s.chartArea;
    for (let r = n.length - 1; r >= 0; --r) {
      const a = n[r].$filler;
      a && (a.line.updateControlPoints(o, a.axis), i && a.fill && Gi(s.ctx, a, o));
    }
  },
  beforeDatasetsDraw(s, t, e) {
    if (e.drawTime !== "beforeDatasetsDraw")
      return;
    const i = s.getSortedVisibleDatasetMetas();
    for (let n = i.length - 1; n >= 0; --n) {
      const o = i[n].$filler;
      Hs(o) && Gi(s.ctx, o, s.chartArea);
    }
  },
  beforeDatasetDraw(s, t, e) {
    const i = t.meta.$filler;
    !Hs(i) || e.drawTime !== "beforeDatasetDraw" || Gi(s.ctx, i, s.chartArea);
  },
  defaults: {
    propagate: !0,
    drawTime: "beforeDatasetDraw"
  }
};
const Xs = (s, t) => {
  let { boxHeight: e = t, boxWidth: i = t } = s;
  return s.usePointStyle && (e = Math.min(e, t), i = s.pointStyleWidth || Math.min(i, t)), {
    boxWidth: i,
    boxHeight: e,
    itemHeight: Math.max(t, e)
  };
}, Zh = (s, t) => s !== null && t !== null && s.datasetIndex === t.datasetIndex && s.index === t.index;
class Us extends mt {
  constructor(t) {
    super(), this._added = !1, this.legendHitBoxes = [], this._hoveredItem = null, this.doughnutMode = !1, this.chart = t.chart, this.options = t.options, this.ctx = t.ctx, this.legendItems = void 0, this.columnSizes = void 0, this.lineWidths = void 0, this.maxHeight = void 0, this.maxWidth = void 0, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.height = void 0, this.width = void 0, this._margins = void 0, this.position = void 0, this.weight = void 0, this.fullSize = void 0;
  }
  update(t, e, i) {
    this.maxWidth = t, this.maxHeight = e, this._margins = i, this.setDimensions(), this.buildLabels(), this.fit();
  }
  setDimensions() {
    this.isHorizontal() ? (this.width = this.maxWidth, this.left = this._margins.left, this.right = this.width) : (this.height = this.maxHeight, this.top = this._margins.top, this.bottom = this.height);
  }
  buildLabels() {
    const t = this.options.labels || {};
    let e = B(t.generateLabels, [
      this.chart
    ], this) || [];
    t.filter && (e = e.filter((i) => t.filter(i, this.chart.data))), t.sort && (e = e.sort((i, n) => t.sort(i, n, this.chart.data))), this.options.reverse && e.reverse(), this.legendItems = e;
  }
  fit() {
    const { options: t, ctx: e } = this;
    if (!t.display) {
      this.width = this.height = 0;
      return;
    }
    const i = t.labels, n = G(i.font), o = n.size, r = this._computeTitleHeight(), { boxWidth: a, itemHeight: c } = Xs(i, o);
    let l, h;
    e.font = n.string, this.isHorizontal() ? (l = this.maxWidth, h = this._fitRows(r, o, a, c) + 10) : (h = this.maxHeight, l = this._fitCols(r, n, a, c) + 10), this.width = Math.min(l, t.maxWidth || this.maxWidth), this.height = Math.min(h, t.maxHeight || this.maxHeight);
  }
  _fitRows(t, e, i, n) {
    const { ctx: o, maxWidth: r, options: { labels: { padding: a } } } = this, c = this.legendHitBoxes = [], l = this.lineWidths = [
      0
    ], h = n + a;
    let d = t;
    o.textAlign = "left", o.textBaseline = "middle";
    let u = -1, f = -h;
    return this.legendItems.forEach((g, p) => {
      const m = i + e / 2 + o.measureText(g.text).width;
      (p === 0 || l[l.length - 1] + m + 2 * a > r) && (d += h, l[l.length - (p > 0 ? 0 : 1)] = 0, f += h, u++), c[p] = {
        left: 0,
        top: f,
        row: u,
        width: m,
        height: n
      }, l[l.length - 1] += m + a;
    }), d;
  }
  _fitCols(t, e, i, n) {
    const { ctx: o, maxHeight: r, options: { labels: { padding: a } } } = this, c = this.legendHitBoxes = [], l = this.columnSizes = [], h = r - t;
    let d = a, u = 0, f = 0, g = 0, p = 0;
    return this.legendItems.forEach((m, y) => {
      const { itemWidth: b, itemHeight: x } = td(i, e, o, m, n);
      y > 0 && f + x + 2 * a > h && (d += u + a, l.push({
        width: u,
        height: f
      }), g += u + a, p++, u = f = 0), c[y] = {
        left: g,
        top: f,
        col: p,
        width: b,
        height: x
      }, u = Math.max(u, b), f += x + a;
    }), d += u, l.push({
      width: u,
      height: f
    }), d;
  }
  adjustHitBoxes() {
    if (!this.options.display)
      return;
    const t = this._computeTitleHeight(), { legendHitBoxes: e, options: { align: i, labels: { padding: n }, rtl: o } } = this, r = re(o, this.left, this.width);
    if (this.isHorizontal()) {
      let a = 0, c = tt(i, this.left + n, this.right - this.lineWidths[a]);
      for (const l of e)
        a !== l.row && (a = l.row, c = tt(i, this.left + n, this.right - this.lineWidths[a])), l.top += this.top + t + n, l.left = r.leftForLtr(r.x(c), l.width), c += l.width + n;
    } else {
      let a = 0, c = tt(i, this.top + t + n, this.bottom - this.columnSizes[a].height);
      for (const l of e)
        l.col !== a && (a = l.col, c = tt(i, this.top + t + n, this.bottom - this.columnSizes[a].height)), l.top = c, l.left += this.left + n, l.left = r.leftForLtr(r.x(l.left), l.width), c += l.height + n;
    }
  }
  isHorizontal() {
    return this.options.position === "top" || this.options.position === "bottom";
  }
  draw() {
    if (this.options.display) {
      const t = this.ctx;
      ki(t, this), this._draw(), Di(t);
    }
  }
  _draw() {
    const { options: t, columnSizes: e, lineWidths: i, ctx: n } = this, { align: o, labels: r } = t, a = $.color, c = re(t.rtl, this.left, this.width), l = G(r.font), { padding: h } = r, d = l.size, u = d / 2;
    let f;
    this.drawTitle(), n.textAlign = c.textAlign("left"), n.textBaseline = "middle", n.lineWidth = 0.5, n.font = l.string;
    const { boxWidth: g, boxHeight: p, itemHeight: m } = Xs(r, d), y = function(M, _, C) {
      if (isNaN(g) || g <= 0 || isNaN(p) || p < 0)
        return;
      n.save();
      const A = P(C.lineWidth, 1);
      if (n.fillStyle = P(C.fillStyle, a), n.lineCap = P(C.lineCap, "butt"), n.lineDashOffset = P(C.lineDashOffset, 0), n.lineJoin = P(C.lineJoin, "miter"), n.lineWidth = A, n.strokeStyle = P(C.strokeStyle, a), n.setLineDash(P(C.lineDash, [])), r.usePointStyle) {
        const T = {
          radius: p * Math.SQRT2 / 2,
          pointStyle: C.pointStyle,
          rotation: C.rotation,
          borderWidth: A
        }, k = c.xPlus(M, g / 2), E = _ + u;
        Fo(n, T, k, E, r.pointStyleWidth && g);
      } else {
        const T = _ + Math.max((d - p) / 2, 0), k = c.leftForLtr(M, g), E = Xt(C.borderRadius);
        n.beginPath(), Object.values(E).some((Q) => Q !== 0) ? ze(n, {
          x: k,
          y: T,
          w: g,
          h: p,
          radius: E
        }) : n.rect(k, T, g, p), n.fill(), A !== 0 && n.stroke();
      }
      n.restore();
    }, b = function(M, _, C) {
      Gt(n, C.text, M, _ + m / 2, l, {
        strikethrough: C.hidden,
        textAlign: c.textAlign(C.textAlign)
      });
    }, x = this.isHorizontal(), w = this._computeTitleHeight();
    x ? f = {
      x: tt(o, this.left + h, this.right - i[0]),
      y: this.top + h + w,
      line: 0
    } : f = {
      x: this.left + h,
      y: tt(o, this.top + w + h, this.bottom - e[0].height),
      line: 0
    }, $o(this.ctx, t.textDirection);
    const v = m + h;
    this.legendItems.forEach((M, _) => {
      n.strokeStyle = M.fontColor, n.fillStyle = M.fontColor;
      const C = n.measureText(M.text).width, A = c.textAlign(M.textAlign || (M.textAlign = r.textAlign)), T = g + u + C;
      let k = f.x, E = f.y;
      c.setWidth(this.width), x ? _ > 0 && k + T + h > this.right && (E = f.y += v, f.line++, k = f.x = tt(o, this.left + h, this.right - i[f.line])) : _ > 0 && E + v > this.bottom && (k = f.x = k + e[f.line].width + h, f.line++, E = f.y = tt(o, this.top + w + h, this.bottom - e[f.line].height));
      const Q = c.x(k);
      if (y(Q, E, M), k = xa(A, k + g + u, x ? k + T : this.right, t.rtl), b(c.x(k), E, M), x)
        f.x += T + h;
      else if (typeof M.text != "string") {
        const ct = l.lineHeight;
        f.y += pr(M, ct) + h;
      } else
        f.y += v;
    }), jo(this.ctx, t.textDirection);
  }
  drawTitle() {
    const t = this.options, e = t.title, i = G(e.font), n = nt(e.padding);
    if (!e.display)
      return;
    const o = re(t.rtl, this.left, this.width), r = this.ctx, a = e.position, c = i.size / 2, l = n.top + c;
    let h, d = this.left, u = this.width;
    if (this.isHorizontal())
      u = Math.max(...this.lineWidths), h = this.top + l, d = tt(t.align, d, this.right - u);
    else {
      const g = this.columnSizes.reduce((p, m) => Math.max(p, m.height), 0);
      h = l + tt(t.align, this.top, this.bottom - g - t.labels.padding - this._computeTitleHeight());
    }
    const f = tt(a, d, d + u);
    r.textAlign = o.textAlign(Pn(a)), r.textBaseline = "middle", r.strokeStyle = e.color, r.fillStyle = e.color, r.font = i.string, Gt(r, e.text, f, h, i);
  }
  _computeTitleHeight() {
    const t = this.options.title, e = G(t.font), i = nt(t.padding);
    return t.display ? e.lineHeight + i.height : 0;
  }
  _getLegendItemAt(t, e) {
    let i, n, o;
    if (Ct(t, this.left, this.right) && Ct(e, this.top, this.bottom)) {
      for (o = this.legendHitBoxes, i = 0; i < o.length; ++i)
        if (n = o[i], Ct(t, n.left, n.left + n.width) && Ct(e, n.top, n.top + n.height))
          return this.legendItems[i];
    }
    return null;
  }
  handleEvent(t) {
    const e = this.options;
    if (!nd(t.type, e))
      return;
    const i = this._getLegendItemAt(t.x, t.y);
    if (t.type === "mousemove" || t.type === "mouseout") {
      const n = this._hoveredItem, o = Zh(n, i);
      n && !o && B(e.onLeave, [
        t,
        n,
        this
      ], this), this._hoveredItem = i, i && !o && B(e.onHover, [
        t,
        i,
        this
      ], this);
    } else
      i && B(e.onClick, [
        t,
        i,
        this
      ], this);
  }
}
function td(s, t, e, i, n) {
  const o = ed(i, s, t, e), r = id(n, i, t.lineHeight);
  return {
    itemWidth: o,
    itemHeight: r
  };
}
function ed(s, t, e, i) {
  let n = s.text;
  return n && typeof n != "string" && (n = n.reduce((o, r) => o.length > r.length ? o : r)), t + e.size / 2 + i.measureText(n).width;
}
function id(s, t, e) {
  let i = s;
  return typeof t.text != "string" && (i = pr(t, e)), i;
}
function pr(s, t) {
  const e = s.text ? s.text.length : 0;
  return t * e;
}
function nd(s, t) {
  return !!((s === "mousemove" || s === "mouseout") && (t.onHover || t.onLeave) || t.onClick && (s === "click" || s === "mouseup"));
}
var sd = {
  id: "legend",
  _element: Us,
  start(s, t, e) {
    const i = s.legend = new Us({
      ctx: s.ctx,
      options: e,
      chart: s
    });
    it.configure(s, i, e), it.addBox(s, i);
  },
  stop(s) {
    it.removeBox(s, s.legend), delete s.legend;
  },
  beforeUpdate(s, t, e) {
    const i = s.legend;
    it.configure(s, i, e), i.options = e;
  },
  afterUpdate(s) {
    const t = s.legend;
    t.buildLabels(), t.adjustHitBoxes();
  },
  afterEvent(s, t) {
    t.replay || s.legend.handleEvent(t.event);
  },
  defaults: {
    display: !0,
    position: "top",
    align: "center",
    fullSize: !0,
    reverse: !1,
    weight: 1e3,
    onClick(s, t, e) {
      const i = t.datasetIndex, n = e.chart;
      n.isDatasetVisible(i) ? (n.hide(i), t.hidden = !0) : (n.show(i), t.hidden = !1);
    },
    onHover: null,
    onLeave: null,
    labels: {
      color: (s) => s.chart.options.color,
      boxWidth: 40,
      padding: 10,
      generateLabels(s) {
        const t = s.data.datasets, { labels: { usePointStyle: e, pointStyle: i, textAlign: n, color: o, useBorderRadius: r, borderRadius: a } } = s.legend.options;
        return s._getSortedDatasetMetas().map((c) => {
          const l = c.controller.getStyle(e ? 0 : void 0), h = nt(l.borderWidth);
          return {
            text: t[c.index].label,
            fillStyle: l.backgroundColor,
            fontColor: o,
            hidden: !c.visible,
            lineCap: l.borderCapStyle,
            lineDash: l.borderDash,
            lineDashOffset: l.borderDashOffset,
            lineJoin: l.borderJoinStyle,
            lineWidth: (h.width + h.height) / 4,
            strokeStyle: l.borderColor,
            pointStyle: i || l.pointStyle,
            rotation: l.rotation,
            textAlign: n || l.textAlign,
            borderRadius: r && (a || l.borderRadius),
            datasetIndex: c.index
          };
        }, this);
      }
    },
    title: {
      color: (s) => s.chart.options.color,
      display: !1,
      position: "center",
      text: ""
    }
  },
  descriptors: {
    _scriptable: (s) => !s.startsWith("on"),
    labels: {
      _scriptable: (s) => ![
        "generateLabels",
        "filter",
        "sort"
      ].includes(s)
    }
  }
};
class Ln extends mt {
  constructor(t) {
    super(), this.chart = t.chart, this.options = t.options, this.ctx = t.ctx, this._padding = void 0, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.width = void 0, this.height = void 0, this.position = void 0, this.weight = void 0, this.fullSize = void 0;
  }
  update(t, e) {
    const i = this.options;
    if (this.left = 0, this.top = 0, !i.display) {
      this.width = this.height = this.right = this.bottom = 0;
      return;
    }
    this.width = this.right = t, this.height = this.bottom = e;
    const n = V(i.text) ? i.text.length : 1;
    this._padding = nt(i.padding);
    const o = n * G(i.font).lineHeight + this._padding.height;
    this.isHorizontal() ? this.height = o : this.width = o;
  }
  isHorizontal() {
    const t = this.options.position;
    return t === "top" || t === "bottom";
  }
  _drawArgs(t) {
    const { top: e, left: i, bottom: n, right: o, options: r } = this, a = r.align;
    let c = 0, l, h, d;
    return this.isHorizontal() ? (h = tt(a, i, o), d = e + t, l = o - i) : (r.position === "left" ? (h = i + t, d = tt(a, n, e), c = F * -0.5) : (h = o - t, d = tt(a, e, n), c = F * 0.5), l = n - e), {
      titleX: h,
      titleY: d,
      maxWidth: l,
      rotation: c
    };
  }
  draw() {
    const t = this.ctx, e = this.options;
    if (!e.display)
      return;
    const i = G(e.font), o = i.lineHeight / 2 + this._padding.top, { titleX: r, titleY: a, maxWidth: c, rotation: l } = this._drawArgs(o);
    Gt(t, e.text, 0, 0, i, {
      color: e.color,
      maxWidth: c,
      rotation: l,
      textAlign: Pn(e.align),
      textBaseline: "middle",
      translation: [
        r,
        a
      ]
    });
  }
}
function od(s, t) {
  const e = new Ln({
    ctx: s.ctx,
    options: t,
    chart: s
  });
  it.configure(s, e, t), it.addBox(s, e), s.titleBlock = e;
}
var rd = {
  id: "title",
  _element: Ln,
  start(s, t, e) {
    od(s, e);
  },
  stop(s) {
    const t = s.titleBlock;
    it.removeBox(s, t), delete s.titleBlock;
  },
  beforeUpdate(s, t, e) {
    const i = s.titleBlock;
    it.configure(s, i, e), i.options = e;
  },
  defaults: {
    align: "center",
    display: !1,
    font: {
      weight: "bold"
    },
    fullSize: !0,
    padding: 10,
    position: "top",
    text: "",
    weight: 2e3
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: !0,
    _indexable: !1
  }
};
const ni = /* @__PURE__ */ new WeakMap();
var ad = {
  id: "subtitle",
  start(s, t, e) {
    const i = new Ln({
      ctx: s.ctx,
      options: e,
      chart: s
    });
    it.configure(s, i, e), it.addBox(s, i), ni.set(s, i);
  },
  stop(s) {
    it.removeBox(s, ni.get(s)), ni.delete(s);
  },
  beforeUpdate(s, t, e) {
    const i = ni.get(s);
    it.configure(s, i, e), i.options = e;
  },
  defaults: {
    align: "center",
    display: !1,
    font: {
      weight: "normal"
    },
    fullSize: !0,
    padding: 0,
    position: "top",
    text: "",
    weight: 1500
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: !0,
    _indexable: !1
  }
};
const _e = {
  average(s) {
    if (!s.length)
      return !1;
    let t, e, i = /* @__PURE__ */ new Set(), n = 0, o = 0;
    for (t = 0, e = s.length; t < e; ++t) {
      const a = s[t].element;
      if (a && a.hasValue()) {
        const c = a.tooltipPosition();
        i.add(c.x), n += c.y, ++o;
      }
    }
    return o === 0 || i.size === 0 ? !1 : {
      x: [
        ...i
      ].reduce((a, c) => a + c) / i.size,
      y: n / o
    };
  },
  nearest(s, t) {
    if (!s.length)
      return !1;
    let e = t.x, i = t.y, n = Number.POSITIVE_INFINITY, o, r, a;
    for (o = 0, r = s.length; o < r; ++o) {
      const c = s[o].element;
      if (c && c.hasValue()) {
        const l = c.getCenterPoint(), h = nn(t, l);
        h < n && (n = h, a = c);
      }
    }
    if (a) {
      const c = a.tooltipPosition();
      e = c.x, i = c.y;
    }
    return {
      x: e,
      y: i
    };
  }
};
function yt(s, t) {
  return t && (V(t) ? Array.prototype.push.apply(s, t) : s.push(t)), s;
}
function St(s) {
  return (typeof s == "string" || s instanceof String) && s.indexOf(`
`) > -1 ? s.split(`
`) : s;
}
function cd(s, t) {
  const { element: e, datasetIndex: i, index: n } = t, o = s.getDatasetMeta(i).controller, { label: r, value: a } = o.getLabelAndValue(n);
  return {
    chart: s,
    label: r,
    parsed: o.getParsed(n),
    raw: s.data.datasets[i].data[n],
    formattedValue: a,
    dataset: o.getDataset(),
    dataIndex: n,
    datasetIndex: i,
    element: e
  };
}
function qs(s, t) {
  const e = s.chart.ctx, { body: i, footer: n, title: o } = s, { boxWidth: r, boxHeight: a } = t, c = G(t.bodyFont), l = G(t.titleFont), h = G(t.footerFont), d = o.length, u = n.length, f = i.length, g = nt(t.padding);
  let p = g.height, m = 0, y = i.reduce((w, v) => w + v.before.length + v.lines.length + v.after.length, 0);
  if (y += s.beforeBody.length + s.afterBody.length, d && (p += d * l.lineHeight + (d - 1) * t.titleSpacing + t.titleMarginBottom), y) {
    const w = t.displayColors ? Math.max(a, c.lineHeight) : c.lineHeight;
    p += f * w + (y - f) * c.lineHeight + (y - 1) * t.bodySpacing;
  }
  u && (p += t.footerMarginTop + u * h.lineHeight + (u - 1) * t.footerSpacing);
  let b = 0;
  const x = function(w) {
    m = Math.max(m, e.measureText(w).width + b);
  };
  return e.save(), e.font = l.string, z(s.title, x), e.font = c.string, z(s.beforeBody.concat(s.afterBody), x), b = t.displayColors ? r + 2 + t.boxPadding : 0, z(i, (w) => {
    z(w.before, x), z(w.lines, x), z(w.after, x);
  }), b = 0, e.font = h.string, z(s.footer, x), e.restore(), m += g.width, {
    width: m,
    height: p
  };
}
function ld(s, t) {
  const { y: e, height: i } = t;
  return e < i / 2 ? "top" : e > s.height - i / 2 ? "bottom" : "center";
}
function hd(s, t, e, i) {
  const { x: n, width: o } = i, r = e.caretSize + e.caretPadding;
  if (s === "left" && n + o + r > t.width || s === "right" && n - o - r < 0)
    return !0;
}
function dd(s, t, e, i) {
  const { x: n, width: o } = e, { width: r, chartArea: { left: a, right: c } } = s;
  let l = "center";
  return i === "center" ? l = n <= (a + c) / 2 ? "left" : "right" : n <= o / 2 ? l = "left" : n >= r - o / 2 && (l = "right"), hd(l, s, t, e) && (l = "center"), l;
}
function Gs(s, t, e) {
  const i = e.yAlign || t.yAlign || ld(s, e);
  return {
    xAlign: e.xAlign || t.xAlign || dd(s, t, e, i),
    yAlign: i
  };
}
function ud(s, t) {
  let { x: e, width: i } = s;
  return t === "right" ? e -= i : t === "center" && (e -= i / 2), e;
}
function fd(s, t, e) {
  let { y: i, height: n } = s;
  return t === "top" ? i += e : t === "bottom" ? i -= n + e : i -= n / 2, i;
}
function Ks(s, t, e, i) {
  const { caretSize: n, caretPadding: o, cornerRadius: r } = s, { xAlign: a, yAlign: c } = e, l = n + o, { topLeft: h, topRight: d, bottomLeft: u, bottomRight: f } = Xt(r);
  let g = ud(t, a);
  const p = fd(t, c, l);
  return c === "center" ? a === "left" ? g += l : a === "right" && (g -= l) : a === "left" ? g -= Math.max(h, u) + n : a === "right" && (g += Math.max(d, f) + n), {
    x: K(g, 0, i.width - t.width),
    y: K(p, 0, i.height - t.height)
  };
}
function si(s, t, e) {
  const i = nt(e.padding);
  return t === "center" ? s.x + s.width / 2 : t === "right" ? s.x + s.width - i.right : s.x + i.left;
}
function Qs(s) {
  return yt([], St(s));
}
function gd(s, t, e) {
  return Lt(s, {
    tooltip: t,
    tooltipItems: e,
    type: "tooltip"
  });
}
function Js(s, t) {
  const e = t && t.dataset && t.dataset.tooltip && t.dataset.tooltip.callbacks;
  return e ? s.override(e) : s;
}
const mr = {
  beforeTitle: vt,
  title(s) {
    if (s.length > 0) {
      const t = s[0], e = t.chart.data.labels, i = e ? e.length : 0;
      if (this && this.options && this.options.mode === "dataset")
        return t.dataset.label || "";
      if (t.label)
        return t.label;
      if (i > 0 && t.dataIndex < i)
        return e[t.dataIndex];
    }
    return "";
  },
  afterTitle: vt,
  beforeBody: vt,
  beforeLabel: vt,
  label(s) {
    if (this && this.options && this.options.mode === "dataset")
      return s.label + ": " + s.formattedValue || s.formattedValue;
    let t = s.dataset.label || "";
    t && (t += ": ");
    const e = s.formattedValue;
    return D(e) || (t += e), t;
  },
  labelColor(s) {
    const e = s.chart.getDatasetMeta(s.datasetIndex).controller.getStyle(s.dataIndex);
    return {
      borderColor: e.borderColor,
      backgroundColor: e.backgroundColor,
      borderWidth: e.borderWidth,
      borderDash: e.borderDash,
      borderDashOffset: e.borderDashOffset,
      borderRadius: 0
    };
  },
  labelTextColor() {
    return this.options.bodyColor;
  },
  labelPointStyle(s) {
    const e = s.chart.getDatasetMeta(s.datasetIndex).controller.getStyle(s.dataIndex);
    return {
      pointStyle: e.pointStyle,
      rotation: e.rotation
    };
  },
  afterLabel: vt,
  afterBody: vt,
  beforeFooter: vt,
  footer: vt,
  afterFooter: vt
};
function rt(s, t, e, i) {
  const n = s[t].call(e, i);
  return typeof n > "u" ? mr[t].call(e, i) : n;
}
class un extends mt {
  constructor(t) {
    super(), this.opacity = 0, this._active = [], this._eventPosition = void 0, this._size = void 0, this._cachedAnimations = void 0, this._tooltipItems = [], this.$animations = void 0, this.$context = void 0, this.chart = t.chart, this.options = t.options, this.dataPoints = void 0, this.title = void 0, this.beforeBody = void 0, this.body = void 0, this.afterBody = void 0, this.footer = void 0, this.xAlign = void 0, this.yAlign = void 0, this.x = void 0, this.y = void 0, this.height = void 0, this.width = void 0, this.caretX = void 0, this.caretY = void 0, this.labelColors = void 0, this.labelPointStyles = void 0, this.labelTextColors = void 0;
  }
  initialize(t) {
    this.options = t, this._cachedAnimations = void 0, this.$context = void 0;
  }
  _resolveAnimations() {
    const t = this._cachedAnimations;
    if (t)
      return t;
    const e = this.chart, i = this.options.setContext(this.getContext()), n = i.enabled && e.options.animation && i.animations, o = new Go(this.chart, n);
    return n._cacheable && (this._cachedAnimations = Object.freeze(o)), o;
  }
  getContext() {
    return this.$context || (this.$context = gd(this.chart.getContext(), this, this._tooltipItems));
  }
  getTitle(t, e) {
    const { callbacks: i } = e, n = rt(i, "beforeTitle", this, t), o = rt(i, "title", this, t), r = rt(i, "afterTitle", this, t);
    let a = [];
    return a = yt(a, St(n)), a = yt(a, St(o)), a = yt(a, St(r)), a;
  }
  getBeforeBody(t, e) {
    return Qs(rt(e.callbacks, "beforeBody", this, t));
  }
  getBody(t, e) {
    const { callbacks: i } = e, n = [];
    return z(t, (o) => {
      const r = {
        before: [],
        lines: [],
        after: []
      }, a = Js(i, o);
      yt(r.before, St(rt(a, "beforeLabel", this, o))), yt(r.lines, rt(a, "label", this, o)), yt(r.after, St(rt(a, "afterLabel", this, o))), n.push(r);
    }), n;
  }
  getAfterBody(t, e) {
    return Qs(rt(e.callbacks, "afterBody", this, t));
  }
  getFooter(t, e) {
    const { callbacks: i } = e, n = rt(i, "beforeFooter", this, t), o = rt(i, "footer", this, t), r = rt(i, "afterFooter", this, t);
    let a = [];
    return a = yt(a, St(n)), a = yt(a, St(o)), a = yt(a, St(r)), a;
  }
  _createItems(t) {
    const e = this._active, i = this.chart.data, n = [], o = [], r = [];
    let a = [], c, l;
    for (c = 0, l = e.length; c < l; ++c)
      a.push(cd(this.chart, e[c]));
    return t.filter && (a = a.filter((h, d, u) => t.filter(h, d, u, i))), t.itemSort && (a = a.sort((h, d) => t.itemSort(h, d, i))), z(a, (h) => {
      const d = Js(t.callbacks, h);
      n.push(rt(d, "labelColor", this, h)), o.push(rt(d, "labelPointStyle", this, h)), r.push(rt(d, "labelTextColor", this, h));
    }), this.labelColors = n, this.labelPointStyles = o, this.labelTextColors = r, this.dataPoints = a, a;
  }
  update(t, e) {
    const i = this.options.setContext(this.getContext()), n = this._active;
    let o, r = [];
    if (!n.length)
      this.opacity !== 0 && (o = {
        opacity: 0
      });
    else {
      const a = _e[i.position].call(this, n, this._eventPosition);
      r = this._createItems(i), this.title = this.getTitle(r, i), this.beforeBody = this.getBeforeBody(r, i), this.body = this.getBody(r, i), this.afterBody = this.getAfterBody(r, i), this.footer = this.getFooter(r, i);
      const c = this._size = qs(this, i), l = Object.assign({}, a, c), h = Gs(this.chart, i, l), d = Ks(i, l, h, this.chart);
      this.xAlign = h.xAlign, this.yAlign = h.yAlign, o = {
        opacity: 1,
        x: d.x,
        y: d.y,
        width: c.width,
        height: c.height,
        caretX: a.x,
        caretY: a.y
      };
    }
    this._tooltipItems = r, this.$context = void 0, o && this._resolveAnimations().update(this, o), t && i.external && i.external.call(this, {
      chart: this.chart,
      tooltip: this,
      replay: e
    });
  }
  drawCaret(t, e, i, n) {
    const o = this.getCaretPosition(t, i, n);
    e.lineTo(o.x1, o.y1), e.lineTo(o.x2, o.y2), e.lineTo(o.x3, o.y3);
  }
  getCaretPosition(t, e, i) {
    const { xAlign: n, yAlign: o } = this, { caretSize: r, cornerRadius: a } = i, { topLeft: c, topRight: l, bottomLeft: h, bottomRight: d } = Xt(a), { x: u, y: f } = t, { width: g, height: p } = e;
    let m, y, b, x, w, v;
    return o === "center" ? (w = f + p / 2, n === "left" ? (m = u, y = m - r, x = w + r, v = w - r) : (m = u + g, y = m + r, x = w - r, v = w + r), b = m) : (n === "left" ? y = u + Math.max(c, h) + r : n === "right" ? y = u + g - Math.max(l, d) - r : y = this.caretX, o === "top" ? (x = f, w = x - r, m = y - r, b = y + r) : (x = f + p, w = x + r, m = y + r, b = y - r), v = x), {
      x1: m,
      x2: y,
      x3: b,
      y1: x,
      y2: w,
      y3: v
    };
  }
  drawTitle(t, e, i) {
    const n = this.title, o = n.length;
    let r, a, c;
    if (o) {
      const l = re(i.rtl, this.x, this.width);
      for (t.x = si(this, i.titleAlign, i), e.textAlign = l.textAlign(i.titleAlign), e.textBaseline = "middle", r = G(i.titleFont), a = i.titleSpacing, e.fillStyle = i.titleColor, e.font = r.string, c = 0; c < o; ++c)
        e.fillText(n[c], l.x(t.x), t.y + r.lineHeight / 2), t.y += r.lineHeight + a, c + 1 === o && (t.y += i.titleMarginBottom - a);
    }
  }
  _drawColorBox(t, e, i, n, o) {
    const r = this.labelColors[i], a = this.labelPointStyles[i], { boxHeight: c, boxWidth: l } = o, h = G(o.bodyFont), d = si(this, "left", o), u = n.x(d), f = c < h.lineHeight ? (h.lineHeight - c) / 2 : 0, g = e.y + f;
    if (o.usePointStyle) {
      const p = {
        radius: Math.min(l, c) / 2,
        pointStyle: a.pointStyle,
        rotation: a.rotation,
        borderWidth: 1
      }, m = n.leftForLtr(u, l) + l / 2, y = g + c / 2;
      t.strokeStyle = o.multiKeyBackground, t.fillStyle = o.multiKeyBackground, on(t, p, m, y), t.strokeStyle = r.borderColor, t.fillStyle = r.backgroundColor, on(t, p, m, y);
    } else {
      t.lineWidth = I(r.borderWidth) ? Math.max(...Object.values(r.borderWidth)) : r.borderWidth || 1, t.strokeStyle = r.borderColor, t.setLineDash(r.borderDash || []), t.lineDashOffset = r.borderDashOffset || 0;
      const p = n.leftForLtr(u, l), m = n.leftForLtr(n.xPlus(u, 1), l - 2), y = Xt(r.borderRadius);
      Object.values(y).some((b) => b !== 0) ? (t.beginPath(), t.fillStyle = o.multiKeyBackground, ze(t, {
        x: p,
        y: g,
        w: l,
        h: c,
        radius: y
      }), t.fill(), t.stroke(), t.fillStyle = r.backgroundColor, t.beginPath(), ze(t, {
        x: m,
        y: g + 1,
        w: l - 2,
        h: c - 2,
        radius: y
      }), t.fill()) : (t.fillStyle = o.multiKeyBackground, t.fillRect(p, g, l, c), t.strokeRect(p, g, l, c), t.fillStyle = r.backgroundColor, t.fillRect(m, g + 1, l - 2, c - 2));
    }
    t.fillStyle = this.labelTextColors[i];
  }
  drawBody(t, e, i) {
    const { body: n } = this, { bodySpacing: o, bodyAlign: r, displayColors: a, boxHeight: c, boxWidth: l, boxPadding: h } = i, d = G(i.bodyFont);
    let u = d.lineHeight, f = 0;
    const g = re(i.rtl, this.x, this.width), p = function(C) {
      e.fillText(C, g.x(t.x + f), t.y + u / 2), t.y += u + o;
    }, m = g.textAlign(r);
    let y, b, x, w, v, M, _;
    for (e.textAlign = r, e.textBaseline = "middle", e.font = d.string, t.x = si(this, m, i), e.fillStyle = i.bodyColor, z(this.beforeBody, p), f = a && m !== "right" ? r === "center" ? l / 2 + h : l + 2 + h : 0, w = 0, M = n.length; w < M; ++w) {
      for (y = n[w], b = this.labelTextColors[w], e.fillStyle = b, z(y.before, p), x = y.lines, a && x.length && (this._drawColorBox(e, t, w, g, i), u = Math.max(d.lineHeight, c)), v = 0, _ = x.length; v < _; ++v)
        p(x[v]), u = d.lineHeight;
      z(y.after, p);
    }
    f = 0, u = d.lineHeight, z(this.afterBody, p), t.y -= o;
  }
  drawFooter(t, e, i) {
    const n = this.footer, o = n.length;
    let r, a;
    if (o) {
      const c = re(i.rtl, this.x, this.width);
      for (t.x = si(this, i.footerAlign, i), t.y += i.footerMarginTop, e.textAlign = c.textAlign(i.footerAlign), e.textBaseline = "middle", r = G(i.footerFont), e.fillStyle = i.footerColor, e.font = r.string, a = 0; a < o; ++a)
        e.fillText(n[a], c.x(t.x), t.y + r.lineHeight / 2), t.y += r.lineHeight + i.footerSpacing;
    }
  }
  drawBackground(t, e, i, n) {
    const { xAlign: o, yAlign: r } = this, { x: a, y: c } = t, { width: l, height: h } = i, { topLeft: d, topRight: u, bottomLeft: f, bottomRight: g } = Xt(n.cornerRadius);
    e.fillStyle = n.backgroundColor, e.strokeStyle = n.borderColor, e.lineWidth = n.borderWidth, e.beginPath(), e.moveTo(a + d, c), r === "top" && this.drawCaret(t, e, i, n), e.lineTo(a + l - u, c), e.quadraticCurveTo(a + l, c, a + l, c + u), r === "center" && o === "right" && this.drawCaret(t, e, i, n), e.lineTo(a + l, c + h - g), e.quadraticCurveTo(a + l, c + h, a + l - g, c + h), r === "bottom" && this.drawCaret(t, e, i, n), e.lineTo(a + f, c + h), e.quadraticCurveTo(a, c + h, a, c + h - f), r === "center" && o === "left" && this.drawCaret(t, e, i, n), e.lineTo(a, c + d), e.quadraticCurveTo(a, c, a + d, c), e.closePath(), e.fill(), n.borderWidth > 0 && e.stroke();
  }
  _updateAnimationTarget(t) {
    const e = this.chart, i = this.$animations, n = i && i.x, o = i && i.y;
    if (n || o) {
      const r = _e[t.position].call(this, this._active, this._eventPosition);
      if (!r)
        return;
      const a = this._size = qs(this, t), c = Object.assign({}, r, this._size), l = Gs(e, t, c), h = Ks(t, c, l, e);
      (n._to !== h.x || o._to !== h.y) && (this.xAlign = l.xAlign, this.yAlign = l.yAlign, this.width = a.width, this.height = a.height, this.caretX = r.x, this.caretY = r.y, this._resolveAnimations().update(this, h));
    }
  }
  _willRender() {
    return !!this.opacity;
  }
  draw(t) {
    const e = this.options.setContext(this.getContext());
    let i = this.opacity;
    if (!i)
      return;
    this._updateAnimationTarget(e);
    const n = {
      width: this.width,
      height: this.height
    }, o = {
      x: this.x,
      y: this.y
    };
    i = Math.abs(i) < 1e-3 ? 0 : i;
    const r = nt(e.padding), a = this.title.length || this.beforeBody.length || this.body.length || this.afterBody.length || this.footer.length;
    e.enabled && a && (t.save(), t.globalAlpha = i, this.drawBackground(o, t, n, e), $o(t, e.textDirection), o.y += r.top, this.drawTitle(o, t, e), this.drawBody(o, t, e), this.drawFooter(o, t, e), jo(t, e.textDirection), t.restore());
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(t, e) {
    const i = this._active, n = t.map(({ datasetIndex: a, index: c }) => {
      const l = this.chart.getDatasetMeta(a);
      if (!l)
        throw new Error("Cannot find a dataset at index " + a);
      return {
        datasetIndex: a,
        element: l.data[c],
        index: c
      };
    }), o = !bi(i, n), r = this._positionChanged(n, e);
    (o || r) && (this._active = n, this._eventPosition = e, this._ignoreReplayEvents = !0, this.update(!0));
  }
  handleEvent(t, e, i = !0) {
    if (e && this._ignoreReplayEvents)
      return !1;
    this._ignoreReplayEvents = !1;
    const n = this.options, o = this._active || [], r = this._getActiveElements(t, o, e, i), a = this._positionChanged(r, t), c = e || !bi(r, o) || a;
    return c && (this._active = r, (n.enabled || n.external) && (this._eventPosition = {
      x: t.x,
      y: t.y
    }, this.update(!0, e))), c;
  }
  _getActiveElements(t, e, i, n) {
    const o = this.options;
    if (t.type === "mouseout")
      return [];
    if (!n)
      return e.filter((a) => this.chart.data.datasets[a.datasetIndex] && this.chart.getDatasetMeta(a.datasetIndex).controller.getParsed(a.index) !== void 0);
    const r = this.chart.getElementsAtEventForMode(t, o.mode, o, i);
    return o.reverse && r.reverse(), r;
  }
  _positionChanged(t, e) {
    const { caretX: i, caretY: n, options: o } = this, r = _e[o.position].call(this, t, e);
    return r !== !1 && (i !== r.x || n !== r.y);
  }
}
S(un, "positioners", _e);
var pd = {
  id: "tooltip",
  _element: un,
  positioners: _e,
  afterInit(s, t, e) {
    e && (s.tooltip = new un({
      chart: s,
      options: e
    }));
  },
  beforeUpdate(s, t, e) {
    s.tooltip && s.tooltip.initialize(e);
  },
  reset(s, t, e) {
    s.tooltip && s.tooltip.initialize(e);
  },
  afterDraw(s) {
    const t = s.tooltip;
    if (t && t._willRender()) {
      const e = {
        tooltip: t
      };
      if (s.notifyPlugins("beforeTooltipDraw", {
        ...e,
        cancelable: !0
      }) === !1)
        return;
      t.draw(s.ctx), s.notifyPlugins("afterTooltipDraw", e);
    }
  },
  afterEvent(s, t) {
    if (s.tooltip) {
      const e = t.replay;
      s.tooltip.handleEvent(t.event, e, t.inChartArea) && (t.changed = !0);
    }
  },
  defaults: {
    enabled: !0,
    external: null,
    position: "average",
    backgroundColor: "rgba(0,0,0,0.8)",
    titleColor: "#fff",
    titleFont: {
      weight: "bold"
    },
    titleSpacing: 2,
    titleMarginBottom: 6,
    titleAlign: "left",
    bodyColor: "#fff",
    bodySpacing: 2,
    bodyFont: {},
    bodyAlign: "left",
    footerColor: "#fff",
    footerSpacing: 2,
    footerMarginTop: 6,
    footerFont: {
      weight: "bold"
    },
    footerAlign: "left",
    padding: 6,
    caretPadding: 2,
    caretSize: 5,
    cornerRadius: 6,
    boxHeight: (s, t) => t.bodyFont.size,
    boxWidth: (s, t) => t.bodyFont.size,
    multiKeyBackground: "#fff",
    displayColors: !0,
    boxPadding: 0,
    borderColor: "rgba(0,0,0,0)",
    borderWidth: 0,
    animation: {
      duration: 400,
      easing: "easeOutQuart"
    },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "x",
          "y",
          "width",
          "height",
          "caretX",
          "caretY"
        ]
      },
      opacity: {
        easing: "linear",
        duration: 200
      }
    },
    callbacks: mr
  },
  defaultRoutes: {
    bodyFont: "font",
    footerFont: "font",
    titleFont: "font"
  },
  descriptors: {
    _scriptable: (s) => s !== "filter" && s !== "itemSort" && s !== "external",
    _indexable: !1,
    callbacks: {
      _scriptable: !1,
      _indexable: !1
    },
    animation: {
      _fallback: !1
    },
    animations: {
      _fallback: "animation"
    }
  },
  additionalOptionScopes: [
    "interaction"
  ]
}, md = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  Colors: Th,
  Decimation: Eh,
  Filler: Jh,
  Legend: sd,
  SubTitle: ad,
  Title: rd,
  Tooltip: pd
});
const yd = (s, t, e, i) => (typeof t == "string" ? (e = s.push(t) - 1, i.unshift({
  index: e,
  label: t
})) : isNaN(t) && (e = null), e);
function bd(s, t, e, i) {
  const n = s.indexOf(t);
  if (n === -1)
    return yd(s, t, e, i);
  const o = s.lastIndexOf(t);
  return n !== o ? e : n;
}
const xd = (s, t) => s === null ? null : K(Math.round(s), 0, t);
function Zs(s) {
  const t = this.getLabels();
  return s >= 0 && s < t.length ? t[s] : s;
}
class fn extends Kt {
  constructor(t) {
    super(t), this._startValue = void 0, this._valueRange = 0, this._addedLabels = [];
  }
  init(t) {
    const e = this._addedLabels;
    if (e.length) {
      const i = this.getLabels();
      for (const { index: n, label: o } of e)
        i[n] === o && i.splice(n, 1);
      this._addedLabels = [];
    }
    super.init(t);
  }
  parse(t, e) {
    if (D(t))
      return null;
    const i = this.getLabels();
    return e = isFinite(e) && i[e] === t ? e : bd(i, t, P(e, t), this._addedLabels), xd(e, i.length - 1);
  }
  determineDataLimits() {
    const { minDefined: t, maxDefined: e } = this.getUserBounds();
    let { min: i, max: n } = this.getMinMax(!0);
    this.options.bounds === "ticks" && (t || (i = 0), e || (n = this.getLabels().length - 1)), this.min = i, this.max = n;
  }
  buildTicks() {
    const t = this.min, e = this.max, i = this.options.offset, n = [];
    let o = this.getLabels();
    o = t === 0 && e === o.length - 1 ? o : o.slice(t, e + 1), this._valueRange = Math.max(o.length - (i ? 0 : 1), 1), this._startValue = this.min - (i ? 0.5 : 0);
    for (let r = t; r <= e; r++)
      n.push({
        value: r
      });
    return n;
  }
  getLabelForValue(t) {
    return Zs.call(this, t);
  }
  configure() {
    super.configure(), this.isHorizontal() || (this._reversePixels = !this._reversePixels);
  }
  getPixelForValue(t) {
    return typeof t != "number" && (t = this.parse(t)), t === null ? NaN : this.getPixelForDecimal((t - this._startValue) / this._valueRange);
  }
  getPixelForTick(t) {
    const e = this.ticks;
    return t < 0 || t > e.length - 1 ? null : this.getPixelForValue(e[t].value);
  }
  getValueForPixel(t) {
    return Math.round(this._startValue + this.getDecimalForPixel(t) * this._valueRange);
  }
  getBasePixel() {
    return this.bottom;
  }
}
S(fn, "id", "category"), S(fn, "defaults", {
  ticks: {
    callback: Zs
  }
});
function wd(s, t) {
  const e = [], { bounds: n, step: o, min: r, max: a, precision: c, count: l, maxTicks: h, maxDigits: d, includeBounds: u } = s, f = o || 1, g = h - 1, { min: p, max: m } = t, y = !D(r), b = !D(a), x = !D(l), w = (m - p) / (d + 1);
  let v = qn((m - p) / g / f) * f, M, _, C, A;
  if (v < 1e-14 && !y && !b)
    return [
      {
        value: p
      },
      {
        value: m
      }
    ];
  A = Math.ceil(m / v) - Math.floor(p / v), A > g && (v = qn(A * v / g / f) * f), D(c) || (M = Math.pow(10, c), v = Math.ceil(v * M) / M), n === "ticks" ? (_ = Math.floor(p / v) * v, C = Math.ceil(m / v) * v) : (_ = p, C = m), y && b && o && ua((a - r) / o, v / 1e3) ? (A = Math.round(Math.min((a - r) / v, h)), v = (a - r) / A, _ = r, C = a) : x ? (_ = y ? r : _, C = b ? a : C, A = l - 1, v = (C - _) / A) : (A = (C - _) / v, ke(A, Math.round(A), v / 1e3) ? A = Math.round(A) : A = Math.ceil(A));
  const T = Math.max(Gn(v), Gn(_));
  M = Math.pow(10, D(c) ? T : c), _ = Math.round(_ * M) / M, C = Math.round(C * M) / M;
  let k = 0;
  for (y && (u && _ !== r ? (e.push({
    value: r
  }), _ < r && k++, ke(Math.round((_ + k * v) * M) / M, r, to(r, w, s)) && k++) : _ < r && k++); k < A; ++k) {
    const E = Math.round((_ + k * v) * M) / M;
    if (b && E > a)
      break;
    e.push({
      value: E
    });
  }
  return b && u && C !== a ? e.length && ke(e[e.length - 1].value, a, to(a, w, s)) ? e[e.length - 1].value = a : e.push({
    value: a
  }) : (!b || C === a) && e.push({
    value: C
  }), e;
}
function to(s, t, { horizontal: e, minRotation: i }) {
  const n = gt(i), o = (e ? Math.sin(n) : Math.cos(n)) || 1e-3, r = 0.75 * t * ("" + s).length;
  return Math.min(t / o, r);
}
class Ci extends Kt {
  constructor(t) {
    super(t), this.start = void 0, this.end = void 0, this._startValue = void 0, this._endValue = void 0, this._valueRange = 0;
  }
  parse(t, e) {
    return D(t) || (typeof t == "number" || t instanceof Number) && !isFinite(+t) ? null : +t;
  }
  handleTickRangeOptions() {
    const { beginAtZero: t } = this.options, { minDefined: e, maxDefined: i } = this.getUserBounds();
    let { min: n, max: o } = this;
    const r = (c) => n = e ? n : c, a = (c) => o = i ? o : c;
    if (t) {
      const c = wt(n), l = wt(o);
      c < 0 && l < 0 ? a(0) : c > 0 && l > 0 && r(0);
    }
    if (n === o) {
      let c = o === 0 ? 1 : Math.abs(o * 0.05);
      a(o + c), t || r(n - c);
    }
    this.min = n, this.max = o;
  }
  getTickLimit() {
    const t = this.options.ticks;
    let { maxTicksLimit: e, stepSize: i } = t, n;
    return i ? (n = Math.ceil(this.max / i) - Math.floor(this.min / i) + 1, n > 1e3 && (console.warn(`scales.${this.id}.ticks.stepSize: ${i} would result generating up to ${n} ticks. Limiting to 1000.`), n = 1e3)) : (n = this.computeTickLimit(), e = e || 11), e && (n = Math.min(e, n)), n;
  }
  computeTickLimit() {
    return Number.POSITIVE_INFINITY;
  }
  buildTicks() {
    const t = this.options, e = t.ticks;
    let i = this.getTickLimit();
    i = Math.max(2, i);
    const n = {
      maxTicks: i,
      bounds: t.bounds,
      min: t.min,
      max: t.max,
      precision: e.precision,
      step: e.stepSize,
      count: e.count,
      maxDigits: this._maxDigits(),
      horizontal: this.isHorizontal(),
      minRotation: e.minRotation || 0,
      includeBounds: e.includeBounds !== !1
    }, o = this._range || this, r = wd(n, o);
    return t.bounds === "ticks" && Ao(r, this, "value"), t.reverse ? (r.reverse(), this.start = this.max, this.end = this.min) : (this.start = this.min, this.end = this.max), r;
  }
  configure() {
    const t = this.ticks;
    let e = this.min, i = this.max;
    if (super.configure(), this.options.offset && t.length) {
      const n = (i - e) / Math.max(t.length - 1, 1) / 2;
      e -= n, i += n;
    }
    this._startValue = e, this._endValue = i, this._valueRange = i - e;
  }
  getLabelForValue(t) {
    return He(t, this.chart.options.locale, this.options.ticks.format);
  }
}
class gn extends Ci {
  determineDataLimits() {
    const { min: t, max: e } = this.getMinMax(!0);
    this.min = Y(t) ? t : 0, this.max = Y(e) ? e : 1, this.handleTickRangeOptions();
  }
  computeTickLimit() {
    const t = this.isHorizontal(), e = t ? this.width : this.height, i = gt(this.options.ticks.minRotation), n = (t ? Math.sin(i) : Math.cos(i)) || 1e-3, o = this._resolveTickFontOptions(0);
    return Math.ceil(e / Math.min(40, o.lineHeight / n));
  }
  getPixelForValue(t) {
    return t === null ? NaN : this.getPixelForDecimal((t - this._startValue) / this._valueRange);
  }
  getValueForPixel(t) {
    return this._startValue + this.getDecimalForPixel(t) * this._valueRange;
  }
}
S(gn, "id", "linear"), S(gn, "defaults", {
  ticks: {
    callback: Ti.formatters.numeric
  }
});
const Be = (s) => Math.floor(kt(s)), Ht = (s, t) => Math.pow(10, Be(s) + t);
function eo(s) {
  return s / Math.pow(10, Be(s)) === 1;
}
function io(s, t, e) {
  const i = Math.pow(10, e), n = Math.floor(s / i);
  return Math.ceil(t / i) - n;
}
function vd(s, t) {
  const e = t - s;
  let i = Be(e);
  for (; io(s, t, i) > 10; )
    i++;
  for (; io(s, t, i) < 10; )
    i--;
  return Math.min(i, Be(s));
}
function Md(s, { min: t, max: e }) {
  t = lt(s.min, t);
  const i = [], n = Be(t);
  let o = vd(t, e), r = o < 0 ? Math.pow(10, Math.abs(o)) : 1;
  const a = Math.pow(10, o), c = n > o ? Math.pow(10, n) : 0, l = Math.round((t - c) * r) / r, h = Math.floor((t - c) / a / 10) * a * 10;
  let d = Math.floor((l - h) / Math.pow(10, o)), u = lt(s.min, Math.round((c + h + d * Math.pow(10, o)) * r) / r);
  for (; u < e; )
    i.push({
      value: u,
      major: eo(u),
      significand: d
    }), d >= 10 ? d = d < 15 ? 15 : 20 : d++, d >= 20 && (o++, d = 2, r = o >= 0 ? 1 : r), u = Math.round((c + h + d * Math.pow(10, o)) * r) / r;
  const f = lt(s.max, u);
  return i.push({
    value: f,
    major: eo(f),
    significand: d
  }), i;
}
class pn extends Kt {
  constructor(t) {
    super(t), this.start = void 0, this.end = void 0, this._startValue = void 0, this._valueRange = 0;
  }
  parse(t, e) {
    const i = Ci.prototype.parse.apply(this, [
      t,
      e
    ]);
    if (i === 0) {
      this._zero = !0;
      return;
    }
    return Y(i) && i > 0 ? i : null;
  }
  determineDataLimits() {
    const { min: t, max: e } = this.getMinMax(!0);
    this.min = Y(t) ? Math.max(0, t) : null, this.max = Y(e) ? Math.max(0, e) : null, this.options.beginAtZero && (this._zero = !0), this._zero && this.min !== this._suggestedMin && !Y(this._userMin) && (this.min = t === Ht(this.min, 0) ? Ht(this.min, -1) : Ht(this.min, 0)), this.handleTickRangeOptions();
  }
  handleTickRangeOptions() {
    const { minDefined: t, maxDefined: e } = this.getUserBounds();
    let i = this.min, n = this.max;
    const o = (a) => i = t ? i : a, r = (a) => n = e ? n : a;
    i === n && (i <= 0 ? (o(1), r(10)) : (o(Ht(i, -1)), r(Ht(n, 1)))), i <= 0 && o(Ht(n, -1)), n <= 0 && r(Ht(i, 1)), this.min = i, this.max = n;
  }
  buildTicks() {
    const t = this.options, e = {
      min: this._userMin,
      max: this._userMax
    }, i = Md(e, this);
    return t.bounds === "ticks" && Ao(i, this, "value"), t.reverse ? (i.reverse(), this.start = this.max, this.end = this.min) : (this.start = this.min, this.end = this.max), i;
  }
  getLabelForValue(t) {
    return t === void 0 ? "0" : He(t, this.chart.options.locale, this.options.ticks.format);
  }
  configure() {
    const t = this.min;
    super.configure(), this._startValue = kt(t), this._valueRange = kt(this.max) - kt(t);
  }
  getPixelForValue(t) {
    return (t === void 0 || t === 0) && (t = this.min), t === null || isNaN(t) ? NaN : this.getPixelForDecimal(t === this.min ? 0 : (kt(t) - this._startValue) / this._valueRange);
  }
  getValueForPixel(t) {
    const e = this.getDecimalForPixel(t);
    return Math.pow(10, this._startValue + e * this._valueRange);
  }
}
S(pn, "id", "logarithmic"), S(pn, "defaults", {
  ticks: {
    callback: Ti.formatters.logarithmic,
    major: {
      enabled: !0
    }
  }
});
function mn(s) {
  const t = s.ticks;
  if (t.display && s.display) {
    const e = nt(t.backdropPadding);
    return P(t.font && t.font.size, $.font.size) + e.height;
  }
  return 0;
}
function Sd(s, t, e) {
  return e = V(e) ? e : [
    e
  ], {
    w: ka(s, t.string, e),
    h: e.length * t.lineHeight
  };
}
function no(s, t, e, i, n) {
  return s === i || s === n ? {
    start: t - e / 2,
    end: t + e / 2
  } : s < i || s > n ? {
    start: t - e,
    end: t
  } : {
    start: t,
    end: t + e
  };
}
function _d(s) {
  const t = {
    l: s.left + s._padding.left,
    r: s.right - s._padding.right,
    t: s.top + s._padding.top,
    b: s.bottom - s._padding.bottom
  }, e = Object.assign({}, t), i = [], n = [], o = s._pointLabels.length, r = s.options.pointLabels, a = r.centerPointLabels ? F / o : 0;
  for (let c = 0; c < o; c++) {
    const l = r.setContext(s.getPointLabelContext(c));
    n[c] = l.padding;
    const h = s.getPointPosition(c, s.drawingArea + n[c], a), d = G(l.font), u = Sd(s.ctx, d, s._pointLabels[c]);
    i[c] = u;
    const f = et(s.getIndexAngle(c) + a), g = Math.round(Cn(f)), p = no(g, h.x, u.w, 0, 180), m = no(g, h.y, u.h, 90, 270);
    Cd(e, t, f, p, m);
  }
  s.setCenterPoint(t.l - e.l, e.r - t.r, t.t - e.t, e.b - t.b), s._pointLabelItems = Td(s, i, n);
}
function Cd(s, t, e, i, n) {
  const o = Math.abs(Math.sin(e)), r = Math.abs(Math.cos(e));
  let a = 0, c = 0;
  i.start < t.l ? (a = (t.l - i.start) / o, s.l = Math.min(s.l, t.l - a)) : i.end > t.r && (a = (i.end - t.r) / o, s.r = Math.max(s.r, t.r + a)), n.start < t.t ? (c = (t.t - n.start) / r, s.t = Math.min(s.t, t.t - c)) : n.end > t.b && (c = (n.end - t.b) / r, s.b = Math.max(s.b, t.b + c));
}
function Ad(s, t, e) {
  const i = s.drawingArea, { extra: n, additionalAngle: o, padding: r, size: a } = e, c = s.getPointPosition(t, i + n + r, o), l = Math.round(Cn(et(c.angle + q))), h = Id(c.y, a.h, l), d = kd(l), u = Dd(c.x, a.w, d);
  return {
    visible: !0,
    x: c.x,
    y: h,
    textAlign: d,
    left: u,
    top: h,
    right: u + a.w,
    bottom: h + a.h
  };
}
function Pd(s, t) {
  if (!t)
    return !0;
  const { left: e, top: i, right: n, bottom: o } = s;
  return !(Pt({
    x: e,
    y: i
  }, t) || Pt({
    x: e,
    y: o
  }, t) || Pt({
    x: n,
    y: i
  }, t) || Pt({
    x: n,
    y: o
  }, t));
}
function Td(s, t, e) {
  const i = [], n = s._pointLabels.length, o = s.options, { centerPointLabels: r, display: a } = o.pointLabels, c = {
    extra: mn(o) / 2,
    additionalAngle: r ? F / n : 0
  };
  let l;
  for (let h = 0; h < n; h++) {
    c.padding = e[h], c.size = t[h];
    const d = Ad(s, h, c);
    i.push(d), a === "auto" && (d.visible = Pd(d, l), d.visible && (l = d));
  }
  return i;
}
function kd(s) {
  return s === 0 || s === 180 ? "center" : s < 180 ? "left" : "right";
}
function Dd(s, t, e) {
  return e === "right" ? s -= t : e === "center" && (s -= t / 2), s;
}
function Id(s, t, e) {
  return e === 90 || e === 270 ? s -= t / 2 : (e > 270 || e < 90) && (s -= t), s;
}
function Ed(s, t, e) {
  const { left: i, top: n, right: o, bottom: r } = e, { backdropColor: a } = t;
  if (!D(a)) {
    const c = Xt(t.borderRadius), l = nt(t.backdropPadding);
    s.fillStyle = a;
    const h = i - l.left, d = n - l.top, u = o - i + l.width, f = r - n + l.height;
    Object.values(c).some((g) => g !== 0) ? (s.beginPath(), ze(s, {
      x: h,
      y: d,
      w: u,
      h: f,
      radius: c
    }), s.fill()) : s.fillRect(h, d, u, f);
  }
}
function Od(s, t) {
  const { ctx: e, options: { pointLabels: i } } = s;
  for (let n = t - 1; n >= 0; n--) {
    const o = s._pointLabelItems[n];
    if (!o.visible)
      continue;
    const r = i.setContext(s.getPointLabelContext(n));
    Ed(e, r, o);
    const a = G(r.font), { x: c, y: l, textAlign: h } = o;
    Gt(e, s._pointLabels[n], c, l + a.lineHeight / 2, a, {
      color: r.color,
      textAlign: h,
      textBaseline: "middle"
    });
  }
}
function yr(s, t, e, i) {
  const { ctx: n } = s;
  if (e)
    n.arc(s.xCenter, s.yCenter, t, 0, W);
  else {
    let o = s.getPointPosition(0, t);
    n.moveTo(o.x, o.y);
    for (let r = 1; r < i; r++)
      o = s.getPointPosition(r, t), n.lineTo(o.x, o.y);
  }
}
function Rd(s, t, e, i, n) {
  const o = s.ctx, r = t.circular, { color: a, lineWidth: c } = t;
  !r && !i || !a || !c || e < 0 || (o.save(), o.strokeStyle = a, o.lineWidth = c, o.setLineDash(n.dash || []), o.lineDashOffset = n.dashOffset, o.beginPath(), yr(s, e, r, i), o.closePath(), o.stroke(), o.restore());
}
function Fd(s, t, e) {
  return Lt(s, {
    label: e,
    index: t,
    type: "pointLabel"
  });
}
class Ce extends Ci {
  constructor(t) {
    super(t), this.xCenter = void 0, this.yCenter = void 0, this.drawingArea = void 0, this._pointLabels = [], this._pointLabelItems = [];
  }
  setDimensions() {
    const t = this._padding = nt(mn(this.options) / 2), e = this.width = this.maxWidth - t.width, i = this.height = this.maxHeight - t.height;
    this.xCenter = Math.floor(this.left + e / 2 + t.left), this.yCenter = Math.floor(this.top + i / 2 + t.top), this.drawingArea = Math.floor(Math.min(e, i) / 2);
  }
  determineDataLimits() {
    const { min: t, max: e } = this.getMinMax(!1);
    this.min = Y(t) && !isNaN(t) ? t : 0, this.max = Y(e) && !isNaN(e) ? e : 0, this.handleTickRangeOptions();
  }
  computeTickLimit() {
    return Math.ceil(this.drawingArea / mn(this.options));
  }
  generateTickLabels(t) {
    Ci.prototype.generateTickLabels.call(this, t), this._pointLabels = this.getLabels().map((e, i) => {
      const n = B(this.options.pointLabels.callback, [
        e,
        i
      ], this);
      return n || n === 0 ? n : "";
    }).filter((e, i) => this.chart.getDataVisibility(i));
  }
  fit() {
    const t = this.options;
    t.display && t.pointLabels.display ? _d(this) : this.setCenterPoint(0, 0, 0, 0);
  }
  setCenterPoint(t, e, i, n) {
    this.xCenter += Math.floor((t - e) / 2), this.yCenter += Math.floor((i - n) / 2), this.drawingArea -= Math.min(this.drawingArea / 2, Math.max(t, e, i, n));
  }
  getIndexAngle(t) {
    const e = W / (this._pointLabels.length || 1), i = this.options.startAngle || 0;
    return et(t * e + gt(i));
  }
  getDistanceFromCenterForValue(t) {
    if (D(t))
      return NaN;
    const e = this.drawingArea / (this.max - this.min);
    return this.options.reverse ? (this.max - t) * e : (t - this.min) * e;
  }
  getValueForDistanceFromCenter(t) {
    if (D(t))
      return NaN;
    const e = t / (this.drawingArea / (this.max - this.min));
    return this.options.reverse ? this.max - e : this.min + e;
  }
  getPointLabelContext(t) {
    const e = this._pointLabels || [];
    if (t >= 0 && t < e.length) {
      const i = e[t];
      return Fd(this.getContext(), t, i);
    }
  }
  getPointPosition(t, e, i = 0) {
    const n = this.getIndexAngle(t) - q + i;
    return {
      x: Math.cos(n) * e + this.xCenter,
      y: Math.sin(n) * e + this.yCenter,
      angle: n
    };
  }
  getPointPositionForValue(t, e) {
    return this.getPointPosition(t, this.getDistanceFromCenterForValue(e));
  }
  getBasePosition(t) {
    return this.getPointPositionForValue(t || 0, this.getBaseValue());
  }
  getPointLabelPosition(t) {
    const { left: e, top: i, right: n, bottom: o } = this._pointLabelItems[t];
    return {
      left: e,
      top: i,
      right: n,
      bottom: o
    };
  }
  drawBackground() {
    const { backgroundColor: t, grid: { circular: e } } = this.options;
    if (t) {
      const i = this.ctx;
      i.save(), i.beginPath(), yr(this, this.getDistanceFromCenterForValue(this._endValue), e, this._pointLabels.length), i.closePath(), i.fillStyle = t, i.fill(), i.restore();
    }
  }
  drawGrid() {
    const t = this.ctx, e = this.options, { angleLines: i, grid: n, border: o } = e, r = this._pointLabels.length;
    let a, c, l;
    if (e.pointLabels.display && Od(this, r), n.display && this.ticks.forEach((h, d) => {
      if (d !== 0 || d === 0 && this.min < 0) {
        c = this.getDistanceFromCenterForValue(h.value);
        const u = this.getContext(d), f = n.setContext(u), g = o.setContext(u);
        Rd(this, f, c, r, g);
      }
    }), i.display) {
      for (t.save(), a = r - 1; a >= 0; a--) {
        const h = i.setContext(this.getPointLabelContext(a)), { color: d, lineWidth: u } = h;
        !u || !d || (t.lineWidth = u, t.strokeStyle = d, t.setLineDash(h.borderDash), t.lineDashOffset = h.borderDashOffset, c = this.getDistanceFromCenterForValue(e.reverse ? this.min : this.max), l = this.getPointPosition(a, c), t.beginPath(), t.moveTo(this.xCenter, this.yCenter), t.lineTo(l.x, l.y), t.stroke());
      }
      t.restore();
    }
  }
  drawBorder() {
  }
  drawLabels() {
    const t = this.ctx, e = this.options, i = e.ticks;
    if (!i.display)
      return;
    const n = this.getIndexAngle(0);
    let o, r;
    t.save(), t.translate(this.xCenter, this.yCenter), t.rotate(n), t.textAlign = "center", t.textBaseline = "middle", this.ticks.forEach((a, c) => {
      if (c === 0 && this.min >= 0 && !e.reverse)
        return;
      const l = i.setContext(this.getContext(c)), h = G(l.font);
      if (o = this.getDistanceFromCenterForValue(this.ticks[c].value), l.showLabelBackdrop) {
        t.font = h.string, r = t.measureText(a.label).width, t.fillStyle = l.backdropColor;
        const d = nt(l.backdropPadding);
        t.fillRect(-r / 2 - d.left, -o - h.size / 2 - d.top, r + d.width, h.size + d.height);
      }
      Gt(t, a.label, 0, -o, h, {
        color: l.color,
        strokeColor: l.textStrokeColor,
        strokeWidth: l.textStrokeWidth
      });
    }), t.restore();
  }
  drawTitle() {
  }
}
S(Ce, "id", "radialLinear"), S(Ce, "defaults", {
  display: !0,
  animate: !0,
  position: "chartArea",
  angleLines: {
    display: !0,
    lineWidth: 1,
    borderDash: [],
    borderDashOffset: 0
  },
  grid: {
    circular: !1
  },
  startAngle: 0,
  ticks: {
    showLabelBackdrop: !0,
    callback: Ti.formatters.numeric
  },
  pointLabels: {
    backdropColor: void 0,
    backdropPadding: 2,
    display: !0,
    font: {
      size: 10
    },
    callback(t) {
      return t;
    },
    padding: 5,
    centerPointLabels: !1
  }
}), S(Ce, "defaultRoutes", {
  "angleLines.color": "borderColor",
  "pointLabels.color": "color",
  "ticks.color": "color"
}), S(Ce, "descriptors", {
  angleLines: {
    _fallback: "grid"
  }
});
const Oi = {
  millisecond: {
    common: !0,
    size: 1,
    steps: 1e3
  },
  second: {
    common: !0,
    size: 1e3,
    steps: 60
  },
  minute: {
    common: !0,
    size: 6e4,
    steps: 60
  },
  hour: {
    common: !0,
    size: 36e5,
    steps: 24
  },
  day: {
    common: !0,
    size: 864e5,
    steps: 30
  },
  week: {
    common: !1,
    size: 6048e5,
    steps: 4
  },
  month: {
    common: !0,
    size: 2628e6,
    steps: 12
  },
  quarter: {
    common: !1,
    size: 7884e6,
    steps: 4
  },
  year: {
    common: !0,
    size: 3154e7
  }
}, at = /* @__PURE__ */ Object.keys(Oi);
function so(s, t) {
  return s - t;
}
function oo(s, t) {
  if (D(t))
    return null;
  const e = s._adapter, { parser: i, round: n, isoWeekday: o } = s._parseOpts;
  let r = t;
  return typeof i == "function" && (r = i(r)), Y(r) || (r = typeof i == "string" ? e.parse(r, i) : e.parse(r)), r === null ? null : (n && (r = n === "week" && (ce(o) || o === !0) ? e.startOf(r, "isoWeek", o) : e.startOf(r, n)), +r);
}
function ro(s, t, e, i) {
  const n = at.length;
  for (let o = at.indexOf(s); o < n - 1; ++o) {
    const r = Oi[at[o]], a = r.steps ? r.steps : Number.MAX_SAFE_INTEGER;
    if (r.common && Math.ceil((e - t) / (a * r.size)) <= i)
      return at[o];
  }
  return at[n - 1];
}
function Ld(s, t, e, i, n) {
  for (let o = at.length - 1; o >= at.indexOf(e); o--) {
    const r = at[o];
    if (Oi[r].common && s._adapter.diff(n, i, r) >= t - 1)
      return r;
  }
  return at[e ? at.indexOf(e) : 0];
}
function zd(s) {
  for (let t = at.indexOf(s) + 1, e = at.length; t < e; ++t)
    if (Oi[at[t]].common)
      return at[t];
}
function ao(s, t, e) {
  if (!e)
    s[t] = !0;
  else if (e.length) {
    const { lo: i, hi: n } = An(e, t), o = e[i] >= t ? e[i] : e[n];
    s[o] = !0;
  }
}
function Nd(s, t, e, i) {
  const n = s._adapter, o = +n.startOf(t[0].value, i), r = t[t.length - 1].value;
  let a, c;
  for (a = o; a <= r; a = +n.add(a, 1, i))
    c = e[a], c >= 0 && (t[c].major = !0);
  return t;
}
function co(s, t, e) {
  const i = [], n = {}, o = t.length;
  let r, a;
  for (r = 0; r < o; ++r)
    a = t[r], n[a] = r, i.push({
      value: a,
      major: !1
    });
  return o === 0 || !e ? i : Nd(s, i, n, e);
}
class Ve extends Kt {
  constructor(t) {
    super(t), this._cache = {
      data: [],
      labels: [],
      all: []
    }, this._unit = "day", this._majorUnit = void 0, this._offsets = {}, this._normalized = !1, this._parseOpts = void 0;
  }
  init(t, e = {}) {
    const i = t.time || (t.time = {}), n = this._adapter = new Xc._date(t.adapters.date);
    n.init(e), Te(i.displayFormats, n.formats()), this._parseOpts = {
      parser: i.parser,
      round: i.round,
      isoWeekday: i.isoWeekday
    }, super.init(t), this._normalized = e.normalized;
  }
  parse(t, e) {
    return t === void 0 ? null : oo(this, t);
  }
  beforeLayout() {
    super.beforeLayout(), this._cache = {
      data: [],
      labels: [],
      all: []
    };
  }
  determineDataLimits() {
    const t = this.options, e = this._adapter, i = t.time.unit || "day";
    let { min: n, max: o, minDefined: r, maxDefined: a } = this.getUserBounds();
    function c(l) {
      !r && !isNaN(l.min) && (n = Math.min(n, l.min)), !a && !isNaN(l.max) && (o = Math.max(o, l.max));
    }
    (!r || !a) && (c(this._getLabelBounds()), (t.bounds !== "ticks" || t.ticks.source !== "labels") && c(this.getMinMax(!1))), n = Y(n) && !isNaN(n) ? n : +e.startOf(Date.now(), i), o = Y(o) && !isNaN(o) ? o : +e.endOf(Date.now(), i) + 1, this.min = Math.min(n, o - 1), this.max = Math.max(n + 1, o);
  }
  _getLabelBounds() {
    const t = this.getLabelTimestamps();
    let e = Number.POSITIVE_INFINITY, i = Number.NEGATIVE_INFINITY;
    return t.length && (e = t[0], i = t[t.length - 1]), {
      min: e,
      max: i
    };
  }
  buildTicks() {
    const t = this.options, e = t.time, i = t.ticks, n = i.source === "labels" ? this.getLabelTimestamps() : this._generate();
    t.bounds === "ticks" && n.length && (this.min = this._userMin || n[0], this.max = this._userMax || n[n.length - 1]);
    const o = this.min, r = this.max, a = ma(n, o, r);
    return this._unit = e.unit || (i.autoSkip ? ro(e.minUnit, this.min, this.max, this._getLabelCapacity(o)) : Ld(this, a.length, e.minUnit, this.min, this.max)), this._majorUnit = !i.major.enabled || this._unit === "year" ? void 0 : zd(this._unit), this.initOffsets(n), t.reverse && a.reverse(), co(this, a, this._majorUnit);
  }
  afterAutoSkip() {
    this.options.offsetAfterAutoskip && this.initOffsets(this.ticks.map((t) => +t.value));
  }
  initOffsets(t = []) {
    let e = 0, i = 0, n, o;
    this.options.offset && t.length && (n = this.getDecimalForValue(t[0]), t.length === 1 ? e = 1 - n : e = (this.getDecimalForValue(t[1]) - n) / 2, o = this.getDecimalForValue(t[t.length - 1]), t.length === 1 ? i = o : i = (o - this.getDecimalForValue(t[t.length - 2])) / 2);
    const r = t.length < 3 ? 0.5 : 0.25;
    e = K(e, 0, r), i = K(i, 0, r), this._offsets = {
      start: e,
      end: i,
      factor: 1 / (e + 1 + i)
    };
  }
  _generate() {
    const t = this._adapter, e = this.min, i = this.max, n = this.options, o = n.time, r = o.unit || ro(o.minUnit, e, i, this._getLabelCapacity(e)), a = P(n.ticks.stepSize, 1), c = r === "week" ? o.isoWeekday : !1, l = ce(c) || c === !0, h = {};
    let d = e, u, f;
    if (l && (d = +t.startOf(d, "isoWeek", c)), d = +t.startOf(d, l ? "day" : r), t.diff(i, e, r) > 1e5 * a)
      throw new Error(e + " and " + i + " are too far apart with stepSize of " + a + " " + r);
    const g = n.ticks.source === "data" && this.getDataTimestamps();
    for (u = d, f = 0; u < i; u = +t.add(u, a, r), f++)
      ao(h, u, g);
    return (u === i || n.bounds === "ticks" || f === 1) && ao(h, u, g), Object.keys(h).sort(so).map((p) => +p);
  }
  getLabelForValue(t) {
    const e = this._adapter, i = this.options.time;
    return i.tooltipFormat ? e.format(t, i.tooltipFormat) : e.format(t, i.displayFormats.datetime);
  }
  format(t, e) {
    const n = this.options.time.displayFormats, o = this._unit, r = e || n[o];
    return this._adapter.format(t, r);
  }
  _tickFormatFunction(t, e, i, n) {
    const o = this.options, r = o.ticks.callback;
    if (r)
      return B(r, [
        t,
        e,
        i
      ], this);
    const a = o.time.displayFormats, c = this._unit, l = this._majorUnit, h = c && a[c], d = l && a[l], u = i[e], f = l && d && u && u.major;
    return this._adapter.format(t, n || (f ? d : h));
  }
  generateTickLabels(t) {
    let e, i, n;
    for (e = 0, i = t.length; e < i; ++e)
      n = t[e], n.label = this._tickFormatFunction(n.value, e, t);
  }
  getDecimalForValue(t) {
    return t === null ? NaN : (t - this.min) / (this.max - this.min);
  }
  getPixelForValue(t) {
    const e = this._offsets, i = this.getDecimalForValue(t);
    return this.getPixelForDecimal((e.start + i) * e.factor);
  }
  getValueForPixel(t) {
    const e = this._offsets, i = this.getDecimalForPixel(t) / e.factor - e.end;
    return this.min + i * (this.max - this.min);
  }
  _getLabelSize(t) {
    const e = this.options.ticks, i = this.ctx.measureText(t).width, n = gt(this.isHorizontal() ? e.maxRotation : e.minRotation), o = Math.cos(n), r = Math.sin(n), a = this._resolveTickFontOptions(0).size;
    return {
      w: i * o + a * r,
      h: i * r + a * o
    };
  }
  _getLabelCapacity(t) {
    const e = this.options.time, i = e.displayFormats, n = i[e.unit] || i.millisecond, o = this._tickFormatFunction(t, 0, co(this, [
      t
    ], this._majorUnit), n), r = this._getLabelSize(o), a = Math.floor(this.isHorizontal() ? this.width / r.w : this.height / r.h) - 1;
    return a > 0 ? a : 1;
  }
  getDataTimestamps() {
    let t = this._cache.data || [], e, i;
    if (t.length)
      return t;
    const n = this.getMatchingVisibleMetas();
    if (this._normalized && n.length)
      return this._cache.data = n[0].controller.getAllParsedValues(this);
    for (e = 0, i = n.length; e < i; ++e)
      t = t.concat(n[e].controller.getAllParsedValues(this));
    return this._cache.data = this.normalize(t);
  }
  getLabelTimestamps() {
    const t = this._cache.labels || [];
    let e, i;
    if (t.length)
      return t;
    const n = this.getLabels();
    for (e = 0, i = n.length; e < i; ++e)
      t.push(oo(this, n[e]));
    return this._cache.labels = this._normalized ? t : this.normalize(t);
  }
  normalize(t) {
    return ko(t.sort(so));
  }
}
S(Ve, "id", "time"), S(Ve, "defaults", {
  bounds: "data",
  adapters: {},
  time: {
    parser: !1,
    unit: !1,
    round: !1,
    isoWeekday: !1,
    minUnit: "millisecond",
    displayFormats: {}
  },
  ticks: {
    source: "auto",
    callback: !1,
    major: {
      enabled: !1
    }
  }
});
function oi(s, t, e) {
  let i = 0, n = s.length - 1, o, r, a, c;
  e ? (t >= s[i].pos && t <= s[n].pos && ({ lo: i, hi: n } = At(s, "pos", t)), { pos: o, time: a } = s[i], { pos: r, time: c } = s[n]) : (t >= s[i].time && t <= s[n].time && ({ lo: i, hi: n } = At(s, "time", t)), { time: o, pos: a } = s[i], { time: r, pos: c } = s[n]);
  const l = r - o;
  return l ? a + (c - a) * (t - o) / l : a;
}
class yn extends Ve {
  constructor(t) {
    super(t), this._table = [], this._minPos = void 0, this._tableRange = void 0;
  }
  initOffsets() {
    const t = this._getTimestampsForTable(), e = this._table = this.buildLookupTable(t);
    this._minPos = oi(e, this.min), this._tableRange = oi(e, this.max) - this._minPos, super.initOffsets(t);
  }
  buildLookupTable(t) {
    const { min: e, max: i } = this, n = [], o = [];
    let r, a, c, l, h;
    for (r = 0, a = t.length; r < a; ++r)
      l = t[r], l >= e && l <= i && n.push(l);
    if (n.length < 2)
      return [
        {
          time: e,
          pos: 0
        },
        {
          time: i,
          pos: 1
        }
      ];
    for (r = 0, a = n.length; r < a; ++r)
      h = n[r + 1], c = n[r - 1], l = n[r], Math.round((h + c) / 2) !== l && o.push({
        time: l,
        pos: r / (a - 1)
      });
    return o;
  }
  _generate() {
    const t = this.min, e = this.max;
    let i = super.getDataTimestamps();
    return (!i.includes(t) || !i.length) && i.splice(0, 0, t), (!i.includes(e) || i.length === 1) && i.push(e), i.sort((n, o) => n - o);
  }
  _getTimestampsForTable() {
    let t = this._cache.all || [];
    if (t.length)
      return t;
    const e = this.getDataTimestamps(), i = this.getLabelTimestamps();
    return e.length && i.length ? t = this.normalize(e.concat(i)) : t = e.length ? e : i, t = this._cache.all = t, t;
  }
  getDecimalForValue(t) {
    return (oi(this._table, t) - this._minPos) / this._tableRange;
  }
  getValueForPixel(t) {
    const e = this._offsets, i = this.getDecimalForPixel(t) / e.factor - e.end;
    return oi(this._table, i * this._tableRange + this._minPos, !0);
  }
}
S(yn, "id", "timeseries"), S(yn, "defaults", Ve.defaults);
var Bd = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CategoryScale: fn,
  LinearScale: gn,
  LogarithmicScale: pn,
  RadialLinearScale: Ce,
  TimeScale: Ve,
  TimeSeriesScale: yn
});
const Vd = [
  Yc,
  vh,
  md,
  Bd
];
dt.register(...Vd);
class mu extends st {
  constructor(t, e) {
    super(), this.charts = /* @__PURE__ */ new Map(), this.updateIntervals = /* @__PURE__ */ new Map(), this.themes = /* @__PURE__ */ new Map(), this.dataCollector = t, this.statisticsEngine = e, this.initializeThemes(), this.setupEventListeners();
  }
  initializeThemes() {
    this.themes.set("default", {
      backgroundColor: "#ffffff",
      gridColor: "#e5e5e5",
      textColor: "#333333",
      colors: [
        "#FF6384",
        "#36A2EB",
        "#FFCE56",
        "#4BC0C0",
        "#9966FF",
        "#FF9F40",
        "#FF6384",
        "#C9CBCF"
      ]
    }), this.themes.set("dark", {
      backgroundColor: "#2d3748",
      gridColor: "#4a5568",
      textColor: "#e2e8f0",
      colors: [
        "#FED7D7",
        "#BEE3F8",
        "#FEFCBF",
        "#B2F5EA",
        "#D6F5D6",
        "#FDEBC5",
        "#F7FAFC",
        "#E2E8F0"
      ]
    }), this.themes.set("accessible", {
      backgroundColor: "#ffffff",
      gridColor: "#cccccc",
      textColor: "#000000",
      colors: [
        "#1f77b4",
        "#ff7f0e",
        "#2ca02c",
        "#d62728",
        "#9467bd",
        "#8c564b",
        "#e377c2",
        "#7f7f7f"
      ]
    });
  }
  setupEventListeners() {
    this.dataCollector.on("data:collected", () => {
      this.updateAllCharts();
    }), this.statisticsEngine && this.statisticsEngine.on("statistic:updated", () => {
      this.updateStatisticsCharts();
    });
  }
  createTimeSeriesChart(t) {
    const e = this.buildTimeSeriesConfig(t), i = new dt(t.container, e);
    if (this.charts.set(t.id, i), t.updateInterval && t.updateInterval > 0) {
      const n = setInterval(() => {
        this.updateChart(t.id);
      }, t.updateInterval);
      this.updateIntervals.set(t.id, n);
    }
    return this.emit("chart:created", { id: t.id, type: "timeSeries" }), i;
  }
  createHistogramChart(t) {
    const e = this.buildHistogramConfig(t), i = new dt(t.container, e);
    return this.charts.set(t.id, i), this.emit("chart:created", { id: t.id, type: "histogram" }), i;
  }
  createScatterPlot(t) {
    const e = this.buildScatterConfig(t), i = new dt(t.container, e);
    return this.charts.set(t.id, i), this.emit("chart:created", { id: t.id, type: "scatter" }), i;
  }
  createNetworkMetricsChart(t) {
    const e = this.buildNetworkMetricsConfig(t), i = new dt(t.container, e);
    if (this.charts.set(t.id, i), t.updateInterval && t.updateInterval > 0) {
      const n = setInterval(() => {
        this.updateNetworkChart(t.id);
      }, t.updateInterval);
      this.updateIntervals.set(t.id, n);
    }
    return this.emit("chart:created", { id: t.id, type: "networkMetrics" }), i;
  }
  createStatisticsDashboard(t, e = "default") {
    const i = document.getElementById(t);
    if (!i)
      throw new Error(`Container with id '${t}' not found`);
    const n = document.createElement("div");
    return n.className = "charts-dashboard", n.innerHTML = `
      <div class="dashboard-grid">
        <div class="chart-container">
          <h3>Population Dynamics</h3>
          <canvas id="${t}_population"></canvas>
        </div>
        <div class="chart-container">
          <h3>Autonomy Levels</h3>
          <canvas id="${t}_autonomy"></canvas>
        </div>
        <div class="chart-container">
          <h3>Network Growth</h3>
          <canvas id="${t}_network"></canvas>
        </div>
        <div class="chart-container">
          <h3>Resource Distribution</h3>
          <canvas id="${t}_resources"></canvas>
        </div>
      </div>
    `, i.appendChild(n), this.createTimeSeriesChart({
      id: `${t}_population`,
      container: document.getElementById(
        `${t}_population`
      ),
      dataSeries: ["totalAgents"],
      title: "Agent Population Over Time",
      updateInterval: 1e3,
      maxDataPoints: 100
    }), this.createTimeSeriesChart({
      id: `${t}_autonomy`,
      container: document.getElementById(
        `${t}_autonomy`
      ),
      dataSeries: ["averageAutonomy"],
      title: "Average Autonomy Level",
      updateInterval: 1e3,
      maxDataPoints: 100
    }), this.createNetworkMetricsChart({
      id: `${t}_network`,
      container: document.getElementById(
        `${t}_network`
      ),
      title: "Network Metrics",
      updateInterval: 1e3,
      maxDataPoints: 100
    }), this.createTimeSeriesChart({
      id: `${t}_resources`,
      container: document.getElementById(
        `${t}_resources`
      ),
      dataSeries: ["averageResources"],
      title: "Average Resources",
      updateInterval: 1e3,
      maxDataPoints: 100
    }), n;
  }
  buildTimeSeriesConfig(t) {
    const e = this.themes.get("default");
    return {
      type: "line",
      data: {
        labels: [],
        datasets: (t.dataSeries || []).map((i, n) => ({
          label: i,
          data: [],
          borderColor: e.colors[n % e.colors.length],
          backgroundColor: e.colors[n % e.colors.length] + "20",
          fill: !1,
          tension: 0.1
        }))
      },
      options: {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          title: {
            display: !0,
            text: t.title || "Time Series Chart"
          },
          legend: {
            display: !0
          }
        },
        scales: {
          x: {
            type: "linear",
            position: "bottom",
            title: {
              display: !0,
              text: "Time Steps"
            }
          },
          y: {
            title: {
              display: !0,
              text: "Value"
            }
          }
        },
        animation: {
          duration: 200
        },
        ...t.options
      }
    };
  }
  buildHistogramConfig(t) {
    const e = this.themes.get("default");
    return {
      type: "bar",
      data: {
        labels: [],
        datasets: [
          {
            label: t.seriesName,
            data: [],
            backgroundColor: e.colors[0] + "80",
            borderColor: e.colors[0],
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          title: {
            display: !0,
            text: t.title || `${t.seriesName} Distribution`
          }
        },
        scales: {
          x: {
            title: {
              display: !0,
              text: "Value Range"
            }
          },
          y: {
            title: {
              display: !0,
              text: "Frequency"
            }
          }
        },
        ...t.options
      }
    };
  }
  buildScatterConfig(t) {
    const e = this.themes.get("default");
    return {
      type: "scatter",
      data: {
        datasets: [
          {
            label: `${t.xSeries} vs ${t.ySeries}`,
            data: [],
            backgroundColor: e.colors[0] + "80",
            borderColor: e.colors[0],
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          title: {
            display: !0,
            text: t.title || `${t.xSeries} vs ${t.ySeries}`
          }
        },
        scales: {
          x: {
            title: {
              display: !0,
              text: t.xSeries
            }
          },
          y: {
            title: {
              display: !0,
              text: t.ySeries
            }
          }
        },
        ...t.options
      }
    };
  }
  buildNetworkMetricsConfig(t) {
    const e = this.themes.get("default");
    return {
      type: "line",
      data: {
        labels: [],
        datasets: [
          {
            label: "Total Connections",
            data: [],
            borderColor: e.colors[0],
            backgroundColor: e.colors[0] + "20",
            yAxisID: "y"
          },
          {
            label: "Network Density",
            data: [],
            borderColor: e.colors[1],
            backgroundColor: e.colors[1] + "20",
            yAxisID: "y1"
          }
        ]
      },
      options: {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          title: {
            display: !0,
            text: t.title || "Network Metrics"
          }
        },
        scales: {
          x: {
            title: {
              display: !0,
              text: "Time Steps"
            }
          },
          y: {
            type: "linear",
            display: !0,
            position: "left",
            title: {
              display: !0,
              text: "Connections"
            }
          },
          y1: {
            type: "linear",
            display: !0,
            position: "right",
            title: {
              display: !0,
              text: "Density"
            },
            grid: {
              drawOnChartArea: !1
            }
          }
        },
        ...t.options
      }
    };
  }
  updateChart(t) {
    const e = this.charts.get(t);
    if (!e)
      return;
    const i = e.config.type;
    i === "line" ? this.updateTimeSeriesChart(t, e) : i === "bar" ? this.updateHistogramChart(t, e) : i === "scatter" && this.updateScatterChart(t, e);
  }
  updateTimeSeriesChart(t, e) {
    const i = e.config;
    (i.data?.datasets || []).forEach((o, r) => {
      const a = o.label;
      if (a) {
        const c = this.dataCollector.getTimeSeries(a), l = 100, h = c.slice(-l);
        r === 0 && (i.data.labels = h.map((d) => d.step)), o.data = h.map((d) => d.value);
      }
    }), e.update("none");
  }
  updateHistogramChart(t, e) {
  }
  updateScatterChart(t, e) {
  }
  updateNetworkChart(t) {
    const e = this.charts.get(t);
    if (!e)
      return;
    const i = this.dataCollector.getSimulationHistory(), n = 100, o = i.slice(-n), r = e.config;
    r.data.labels = o.map((a) => a.step), r.data?.datasets && r.data.datasets.length >= 2 && (r.data.datasets[0].data = o.map(
      (a) => a.totalConnections
    ), r.data.datasets[1].data = o.map((a) => a.networkDensity)), e.update("none");
  }
  updateAllCharts() {
    this.charts.forEach((t, e) => {
      this.updateChart(e);
    });
  }
  updateStatisticsCharts() {
    if (!this.statisticsEngine)
      return;
    const t = this.statisticsEngine.getAllCurrentStatistics();
    this.emit("statistics:updated", t);
  }
  // Public API methods
  setTheme(t, e) {
    const i = this.charts.get(t), n = this.themes.get(e);
    if (!i || !n)
      return;
    const o = i.config;
    o.data?.datasets && o.data.datasets.forEach((r, a) => {
      "borderColor" in r && (r.borderColor = n.colors[a % n.colors.length]), "backgroundColor" in r && (r.backgroundColor = n.colors[a % n.colors.length] + "20");
    }), i.update();
  }
  destroyChart(t) {
    const e = this.charts.get(t), i = this.updateIntervals.get(t);
    e && (e.destroy(), this.charts.delete(t)), i && (clearInterval(i), this.updateIntervals.delete(t)), this.emit("chart:destroyed", { id: t });
  }
  destroyAllCharts() {
    Array.from(this.charts.keys()).forEach((t) => {
      this.destroyChart(t);
    });
  }
  exportChart(t, e = "png") {
    const i = this.charts.get(t);
    return i ? i.toBase64Image("image/" + e, 1) : null;
  }
  getChartSummary() {
    return {
      totalCharts: this.charts.size,
      activeCharts: Array.from(this.charts.keys()),
      availableThemes: Array.from(this.themes.keys()),
      availableDataSeries: this.dataCollector.getAvailableTimeSeries()
    };
  }
}
class yu {
  constructor(t = {}) {
    this.trajectoryData = [], this.config = {
      fields: t.fields || [],
      filter: t.filter || (() => !0),
      includeTimestamps: t.includeTimestamps ?? !0,
      sampleRate: t.sampleRate || 1,
      maxRecords: t.maxRecords || 1 / 0,
      includePosition: t.includePosition ?? !0,
      includeVelocity: t.includeVelocity ?? !1
    };
  }
  /**
   * Record current simulation state for trajectory export
   */
  recordTrajectoryStep(t, e) {
    if (e % this.config.sampleRate !== 0)
      return;
    const i = Date.now(), n = t.getAllAgents().filter(this.config.filter);
    for (const o of n) {
      if (this.trajectoryData.length >= this.config.maxRecords)
        break;
      const r = {
        step: e,
        timestamp: i,
        agentId: o.id
      };
      if (this.config.includePosition && "position" in o) {
        const a = o.position;
        a && typeof a.x == "number" && typeof a.y == "number" && (r.position = { x: a.x, y: a.y });
      }
      if (this.config.includeVelocity && "velocity" in o) {
        const a = o.velocity;
        a && typeof a.x == "number" && typeof a.y == "number" && (r.velocity = { x: a.x, y: a.y });
      }
      if (this.config.fields.length > 0)
        for (const a of this.config.fields)
          r[a] = o.getProperty(a) ?? null;
      else {
        const a = o.getProperties();
        for (const [c, l] of Object.entries(a))
          c !== "position" && c !== "velocity" && (r[c] = l);
      }
      this.trajectoryData.push(r);
    }
  }
  /**
   * Export trajectories as CSV with proper formatting
   */
  exportTrajectoriesCSV() {
    if (this.trajectoryData.length === 0)
      return "";
    const t = /* @__PURE__ */ new Set();
    for (const n of this.trajectoryData)
      Object.keys(n).forEach((o) => {
        o === "position" || o === "velocity" ? (o === "position" && n.position && (t.add("position_x"), t.add("position_y")), o === "velocity" && n.velocity && (t.add("velocity_x"), t.add("velocity_y"))) : t.add(o);
      });
    const e = Array.from(t).sort((n, o) => {
      const r = ["step", "timestamp", "agentId", "position_x", "position_y", "velocity_x", "velocity_y"], a = r.indexOf(n), c = r.indexOf(o);
      return a !== -1 && c !== -1 ? a - c : a !== -1 ? -1 : c !== -1 ? 1 : n.localeCompare(o);
    }), i = [e.join(",")];
    for (const n of this.trajectoryData) {
      const o = e.map((r) => {
        if (r === "position_x")
          return n.position?.x ?? "";
        if (r === "position_y")
          return n.position?.y ?? "";
        if (r === "velocity_x")
          return n.velocity?.x ?? "";
        if (r === "velocity_y")
          return n.velocity?.y ?? "";
        const a = n[r];
        return this.formatCSVValue(a ?? "");
      });
      i.push(o.join(","));
    }
    return i.join(`
`);
  }
  /**
   * Export network data with comprehensive metrics
   */
  exportNetwork(t, e) {
    const i = [], n = [], o = /* @__PURE__ */ new Map(), r = e.getAllAgents();
    for (const f of r) {
      const g = {
        id: f.id,
        type: f.constructor.name,
        properties: f.getProperties()
      };
      if ("position" in f) {
        const p = f.position;
        p && typeof p.x == "number" && typeof p.y == "number" && (g.position = { x: p.x, y: p.y });
      }
      i.push(g), o.set(f.id, 0);
    }
    for (const f of r) {
      const g = t.getConnections(f.id);
      for (const p of g)
        n.push({
          source: f.id,
          target: p.target,
          type: p.type,
          strength: p.weight
        }), o.set(f.id, (o.get(f.id) || 0) + 1), o.set(p.target, (o.get(p.target) || 0) + 1);
    }
    const a = i.length, c = n.length, l = a * (a - 1) / 2, h = l > 0 ? c / l : 0, d = Array.from(o.values()).reduce((f, g) => f + g, 0), u = a > 0 ? d / a : 0;
    return {
      nodes: i,
      edges: n,
      metrics: {
        nodeCount: a,
        edgeCount: c,
        density: h,
        averageDegree: u
      }
    };
  }
  /**
   * Export network as GraphML format for visualization tools
   */
  exportNetworkGraphML(t, e) {
    const i = this.exportNetwork(t, e);
    let n = `<?xml version="1.0" encoding="UTF-8"?>
`;
    n += `<graphml xmlns="http://graphml.graphdrawing.org/xmlns">
`, n += `  <key id="type" for="node" attr.name="type" attr.type="string"/>
`, n += `  <key id="x" for="node" attr.name="x" attr.type="double"/>
`, n += `  <key id="y" for="node" attr.name="y" attr.type="double"/>
`, n += `  <key id="connection_type" for="edge" attr.name="type" attr.type="string"/>
`, n += `  <key id="strength" for="edge" attr.name="strength" attr.type="double"/>
`, n += `  <graph id="G" edgedefault="undirected">
`;
    for (const o of i.nodes)
      n += `    <node id="${o.id}">
`, n += `      <data key="type">${o.type}</data>
`, o.position && (n += `      <data key="x">${o.position.x}</data>
`, n += `      <data key="y">${o.position.y}</data>
`), n += `    </node>
`;
    for (const o of i.edges)
      n += `    <edge source="${o.source}" target="${o.target}">
`, n += `      <data key="connection_type">${o.type}</data>
`, n += `      <data key="strength">${o.strength}</data>
`, n += `    </edge>
`;
    return n += `  </graph>
`, n += "</graphml>", n;
  }
  /**
   * Export environmental metrics with spatial analysis
   */
  exportEnvironmentalMetrics(t, e) {
    const i = t.getDimensions(), n = e.getAllAgents();
    let o = 0, r = 0, a = 0;
    for (const x of n)
      if ("position" in x) {
        const w = x.position;
        w && typeof w.x == "number" && typeof w.y == "number" && (o += w.x, r += w.y, a++);
      }
    const c = a > 0 ? { x: o / a, y: r / a } : { x: i.width / 2, y: i.height / 2 };
    let l = 0;
    for (const x of n)
      if ("position" in x) {
        const w = x.position;
        if (w && typeof w.x == "number" && typeof w.y == "number") {
          const v = w.x - c.x, M = w.y - c.y;
          l += Math.sqrt(v * v + M * M);
        }
      }
    const h = a > 0 ? l / a : 0, d = 50, u = i.width / d, f = i.height / d, g = Array(d).fill(0).map(() => Array(d).fill(0));
    for (const x of n)
      if ("position" in x) {
        const w = x.position;
        if (w && typeof w.x == "number" && typeof w.y == "number") {
          const v = Math.floor(w.x / u), M = Math.floor(w.y / f);
          v >= 0 && v < d && M >= 0 && M < d && g[M] && g[M][v]++;
        }
      }
    const p = g.flat(), m = p.reduce((x, w) => x + w, 0) / p.length, y = p.reduce((x, w) => x + Math.pow(w - m, 2), 0) / p.length, b = Math.sqrt(y) / (m + 1);
    return {
      type: t.constructor.name,
      dimensions: i,
      agentCount: n.length,
      densityMap: g,
      spatialMetrics: {
        centerOfMass: c,
        dispersion: h,
        clustering: b
      }
    };
  }
  /**
   * Stream export for memory-efficient large dataset handling
   */
  *streamTrajectoryData(t = 1e3) {
    for (let e = 0; e < this.trajectoryData.length; e += t)
      yield this.trajectoryData.slice(e, e + t);
  }
  /**
   * Get summary statistics for the recorded data
   */
  getExportSummary() {
    if (this.trajectoryData.length === 0)
      return {
        totalRecords: 0,
        uniqueAgents: 0,
        timeRange: { start: 0, end: 0 },
        stepRange: { start: 0, end: 0 },
        averageRecordsPerStep: 0
      };
    const t = new Set(this.trajectoryData.map((n) => n.agentId)), e = this.trajectoryData.map((n) => n.step), i = this.trajectoryData.map((n) => n.timestamp);
    return {
      totalRecords: this.trajectoryData.length,
      uniqueAgents: t.size,
      timeRange: {
        start: Math.min(...i),
        end: Math.max(...i)
      },
      stepRange: {
        start: Math.min(...e),
        end: Math.max(...e)
      },
      averageRecordsPerStep: this.trajectoryData.length / (new Set(e).size || 1)
    };
  }
  /**
   * Clear recorded trajectory data
   */
  clear() {
    this.trajectoryData = [];
  }
  /**
   * Format value for CSV export
   */
  formatCSVValue(t) {
    if (t == null)
      return "";
    if (typeof t == "string") {
      const e = t.replace(/"/g, '""');
      return e.includes(",") || e.includes(`
`) ? `"${e}"` : e;
    }
    return typeof t == "boolean" ? t ? "true" : "false" : typeof t == "object" ? `"${JSON.stringify(t).replace(/"/g, '""')}"` : String(t);
  }
}
class bu extends st {
  constructor(t = { windowSize: 100, overlapSize: 50, updateInterval: 10 }, e = 1e4) {
    super(), this.timeSeriesBuffer = /* @__PURE__ */ new Map(), this.circularBuffers = /* @__PURE__ */ new Map(), this.windowConfig = t, this.bufferSize = e;
  }
  /**
   * Calculate comprehensive network metrics
   */
  calculateNetworkMetrics(t, e) {
    const i = e.getAllAgents(), n = /* @__PURE__ */ new Map();
    for (const b of i) {
      const x = t.getConnections(b.id);
      n.set(b.id, new Set(x.map((w) => w.target)));
    }
    const o = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
    for (const [b, x] of n) {
      const w = x.size;
      r.set(b, w), o.set(w, (o.get(w) || 0) + 1);
    }
    const a = this.calculateClusteringCoefficient(n), c = i.length, l = Array.from(n.values()).reduce((b, x) => b + x.size, 0) / 2, h = c > 1 ? 2 * l / (c * (c - 1)) : 0, d = this.findConnectedComponents(n), u = Math.max(...d.map((b) => b.size), 0), f = this.calculateBetweennessCentrality(n), { avgPathLength: g, diameter: p } = this.calculatePathMetrics(n), m = this.calculateModularity(n, d), y = this.calculateAssortativity(n, r);
    return {
      clustering: a,
      avgPathLength: g,
      diameter: p,
      density: h,
      components: d.length,
      largestComponentSize: u,
      degreeDistribution: o,
      centralityScores: f,
      modularity: m,
      assortativity: y
    };
  }
  /**
   * Calculate comprehensive spatial metrics
   */
  calculateSpatialMetrics(t, e) {
    const i = t.map((g) => {
      if ("position" in g) {
        const p = g.position;
        return { x: p.x, y: p.y };
      }
      return { x: 0, y: 0 };
    });
    if (i.length === 0)
      return this.getEmptySpatialMetrics();
    const n = this.calculateDispersion(i), o = this.calculateSpatialClustering(i), r = this.calculateNearestNeighborIndex(i, e), a = this.calculateRipleyK(i, e), c = this.calculateMoranI(i, t), l = this.calculateSpatialGini(i, e), h = this.calculateQuadratCounts(i, e, 10), d = this.detectHotspots(i, e), u = this.calculateConvexHullArea(i), f = this.calculateSpatialAutocorrelation(i, t);
    return {
      dispersion: n,
      clustering: o,
      nearestNeighborIndex: r,
      ripleyK: a,
      moranI: c,
      giniCoefficient: l,
      quadratCounts: h,
      hotspots: d,
      convexHullArea: u,
      spatialAutocorrelation: f
    };
  }
  /**
   * Add time-series data point with circular buffer management
   */
  addTimeSeriesPoint(t, e, i) {
    this.circularBuffers.has(t) || this.circularBuffers.set(t, []);
    const n = this.circularBuffers.get(t);
    n.push(e), n.length > this.bufferSize && n.shift(), this.timeSeriesBuffer.has(t) || this.timeSeriesBuffer.set(t, []);
    const o = this.timeSeriesBuffer.get(t);
    o.push({ step: i, value: e, timestamp: Date.now() });
    const r = i - this.windowConfig.windowSize, a = o.findIndex((c) => c.step >= r);
    a > 0 && o.splice(0, a), this.emit("metric:added", { metric: t, value: e, step: i });
  }
  /**
   * Get moving statistics for a metric
   */
  getMovingStatistics(t, e) {
    const i = this.circularBuffers.get(t);
    if (!i || i.length === 0)
      return null;
    const n = e || this.windowConfig.windowSize, o = i.slice(-n), r = o.reduce((u, f) => u + f, 0) / o.length, a = o.reduce((u, f) => u + Math.pow(f - r, 2), 0) / o.length, c = Math.sqrt(a), l = Math.min(...o), h = Math.max(...o), d = this.calculateTrend(o);
    return { mean: r, std: c, min: l, max: h, trend: d };
  }
  /**
   * Calculate network clustering coefficient
   */
  calculateClusteringCoefficient(t) {
    let e = 0, i = 0;
    for (const [, n] of t) {
      const o = n.size;
      if (o < 2)
        continue;
      let r = 0;
      const a = Array.from(n);
      for (let l = 0; l < a.length; l++)
        for (let h = l + 1; h < a.length; h++) {
          const d = a[l], u = a[h];
          d && u && t.get(d)?.has(u) && r++;
        }
      const c = o * (o - 1) / 2;
      e += r / c, i++;
    }
    return i > 0 ? e / i : 0;
  }
  /**
   * Find connected components using DFS
   */
  findConnectedComponents(t) {
    const e = /* @__PURE__ */ new Set(), i = [];
    for (const n of t.keys())
      if (!e.has(n)) {
        const o = /* @__PURE__ */ new Set();
        this.dfs(n, t, e, o), i.push(o);
      }
    return i;
  }
  /**
   * Depth-first search helper
   */
  dfs(t, e, i, n) {
    i.add(t), n.add(t);
    const o = e.get(t) || /* @__PURE__ */ new Set();
    for (const r of o)
      i.has(r) || this.dfs(r, e, i, n);
  }
  /**
   * Calculate betweenness centrality
   */
  calculateBetweennessCentrality(t) {
    const e = /* @__PURE__ */ new Map(), i = Array.from(t.keys());
    for (const r of i)
      e.set(r, 0);
    for (const r of i) {
      const a = this.bfs(r, t);
      for (const [c, l] of a)
        l > 0 && l < 1 / 0 && e.set(c, (e.get(c) || 0) + 1 / l);
    }
    const n = i.length, o = n > 2 ? 1 / ((n - 1) * (n - 2)) : 1;
    for (const [r, a] of e)
      e.set(r, a * o);
    return e;
  }
  /**
   * Breadth-first search for distances
   */
  bfs(t, e) {
    const i = /* @__PURE__ */ new Map(), n = [t];
    for (i.set(t, 0); n.length > 0; ) {
      const o = n.shift(), r = i.get(o), a = e.get(o) || /* @__PURE__ */ new Set();
      for (const c of a)
        i.has(c) || (i.set(c, r + 1), n.push(c));
    }
    return i;
  }
  /**
   * Calculate path metrics
   */
  calculatePathMetrics(t) {
    const e = Array.from(t.keys());
    let i = 0, n = 0, o = 0;
    for (const a of e) {
      const c = this.bfs(a, t);
      for (const [l, h] of c)
        a !== l && h < 1 / 0 && (i += h, n++, o = Math.max(o, h));
    }
    return { avgPathLength: n > 0 ? i / n : 0, diameter: o };
  }
  /**
   * Calculate modularity (simplified)
   */
  calculateModularity(t, e) {
    const i = Array.from(t.values()).reduce((o, r) => o + r.size, 0) / 2;
    if (i === 0)
      return 0;
    let n = 0;
    for (const o of e) {
      let r = 0, a = 0;
      for (const l of o) {
        const h = t.get(l) || /* @__PURE__ */ new Set();
        a += h.size;
        for (const d of h)
          o.has(d) && r++;
      }
      r /= 2;
      const c = a * a / (4 * i);
      n += r / i - c / i;
    }
    return n;
  }
  /**
   * Calculate assortativity coefficient
   */
  calculateAssortativity(t, e) {
    let i = 0, n = 0, o = 0, r = 0;
    for (const [h, d] of t) {
      const u = e.get(h) || 0;
      for (const f of d) {
        const g = e.get(f) || 0;
        i += u * g, n += u + g, o += u * u + g * g, r++;
      }
    }
    if (r === 0)
      return 0;
    const a = n / (2 * r), c = i / r - a * a, l = o / (2 * r) - a * a;
    return l !== 0 ? c / l : 0;
  }
  /**
   * Calculate spatial dispersion
   */
  calculateDispersion(t) {
    if (t.length === 0)
      return 0;
    const e = t.reduce((o, r) => o + r.x, 0) / t.length, i = t.reduce((o, r) => o + r.y, 0) / t.length;
    return t.reduce((o, r) => {
      const a = r.x - e, c = r.y - i;
      return o + Math.sqrt(a * a + c * c);
    }, 0) / t.length;
  }
  /**
   * Calculate spatial clustering using nearest neighbor distances
   */
  calculateSpatialClustering(t) {
    if (t.length < 2)
      return 0;
    const e = [];
    for (let o = 0; o < t.length; o++) {
      let r = 1 / 0;
      for (let a = 0; a < t.length; a++)
        if (o !== a && t[o] && t[a]) {
          const c = t[o].x - t[a].x, l = t[o].y - t[a].y, h = Math.sqrt(c * c + l * l);
          r = Math.min(r, h);
        }
      r < 1 / 0 && e.push(r);
    }
    const i = e.reduce((o, r) => o + r, 0) / e.length, n = e.reduce((o, r) => o + Math.pow(r - i, 2), 0) / e.length;
    return Math.sqrt(n) / i;
  }
  /**
   * Calculate nearest neighbor index
   */
  calculateNearestNeighborIndex(t, e) {
    if (t.length < 2)
      return 0;
    const i = this.calculateMeanNearestNeighborDistance(t), n = e.getDimensions().width * e.getDimensions().height, o = t.length / n, r = 1 / (2 * Math.sqrt(o));
    return i / r;
  }
  /**
   * Calculate mean nearest neighbor distance
   */
  calculateMeanNearestNeighborDistance(t) {
    if (t.length < 2)
      return 0;
    let e = 0;
    for (let i = 0; i < t.length; i++) {
      let n = 1 / 0;
      for (let o = 0; o < t.length; o++)
        if (i !== o && t[i] && t[o]) {
          const r = t[i].x - t[o].x, a = t[i].y - t[o].y, c = Math.sqrt(r * r + a * a);
          n = Math.min(n, c);
        }
      n < 1 / 0 && (e += n);
    }
    return e / t.length;
  }
  /**
   * Calculate Ripley's K function
   */
  calculateRipleyK(t, e) {
    const i = [10, 20, 30, 40, 50], n = e.getDimensions().width * e.getDimensions().height, o = t.length;
    return i.map((r) => {
      let a = 0;
      for (let h = 0; h < t.length; h++)
        for (let d = 0; d < t.length; d++)
          if (h !== d && t[h] && t[d]) {
            const u = t[h].x - t[d].x, f = t[h].y - t[d].y;
            Math.sqrt(u * u + f * f) <= r && a++;
          }
      const c = n * a / (o * o);
      return Math.sqrt(c / Math.PI) - r;
    });
  }
  /**
   * Calculate Moran's I for spatial autocorrelation
   */
  calculateMoranI(t, e) {
    if (t.length < 2)
      return 0;
    const i = e.map((c) => c.getProperty("autonomy") || 0), n = i.reduce((c, l) => c + l, 0) / i.length;
    let o = 0, r = 0, a = 0;
    for (let c = 0; c < t.length; c++) {
      for (let l = 0; l < t.length; l++)
        if (c !== l && t[c] && t[l] && i[c] !== void 0 && i[l] !== void 0) {
          const h = t[c].x - t[l].x, d = t[c].y - t[l].y, u = Math.sqrt(h * h + d * d), f = u > 0 ? 1 / u : 0;
          o += f * (i[c] - n) * (i[l] - n), a += f;
        }
      i[c] !== void 0 && (r += Math.pow(i[c] - n, 2));
    }
    return t.length / a * (o / r);
  }
  /**
   * Calculate spatial Gini coefficient
   */
  calculateSpatialGini(t, e) {
    const n = e.getDimensions(), o = n.width / 10, r = n.height / 10, a = Array(10 * 10).fill(0);
    for (const d of t) {
      const u = Math.floor(d.x / o), f = Math.floor(d.y / r);
      u >= 0 && u < 10 && f >= 0 && f < 10 && a[f * 10 + u]++;
    }
    a.sort((d, u) => d - u);
    const c = a.length;
    let l = 0;
    for (let d = 0; d < c; d++)
      l += (2 * (d + 1) - c - 1) * a[d];
    const h = a.reduce((d, u) => d + u, 0);
    return h > 0 ? l / (c * h) : 0;
  }
  /**
   * Calculate quadrat counts
   */
  calculateQuadratCounts(t, e, i) {
    const n = e.getDimensions(), o = n.width / i, r = n.height / i, a = Array(i).fill(0).map(() => Array(i).fill(0));
    for (const c of t) {
      const l = Math.floor(c.x / o), h = Math.floor(c.y / r);
      l >= 0 && l < i && h >= 0 && h < i && a[h] && a[h][l]++;
    }
    return a;
  }
  /**
   * Detect spatial hotspots
   */
  detectHotspots(t, e) {
    const o = e.getDimensions(), r = o.width / 20, a = o.height / 20, c = Array(20).fill(0).map(() => Array(20).fill(0));
    for (let h = 0; h < 20; h++)
      for (let d = 0; d < 20; d++) {
        const u = (d + 0.5) * r, f = (h + 0.5) * a;
        let g = 0;
        for (const p of t) {
          const m = p.x - u, y = p.y - f, b = Math.sqrt(m * m + y * y);
          b < 30 && (g += Math.exp(-(b * b) / (2 * 30 * 30)));
        }
        c[h] && (c[h][d] = g);
      }
    const l = [];
    for (let h = 1; h < 20 - 1; h++)
      for (let d = 1; d < 20 - 1; d++) {
        const u = c[h]?.[d] ?? 0;
        let f = !0;
        for (let g = -1; g <= 1; g++) {
          for (let p = -1; p <= 1; p++)
            if ((p !== 0 || g !== 0) && (c[h + g]?.[d + p] ?? 0) >= u) {
              f = !1;
              break;
            }
          if (!f)
            break;
        }
        f && u > 0.5 && l.push({
          x: (d + 0.5) * r,
          y: (h + 0.5) * a,
          intensity: u
        });
      }
    return l.sort((h, d) => d.intensity - h.intensity).slice(0, 5);
  }
  /**
   * Calculate convex hull area
   */
  calculateConvexHullArea(t) {
    if (t.length < 3)
      return 0;
    const e = this.convexHull(t);
    let i = 0;
    for (let n = 0; n < e.length; n++) {
      const o = (n + 1) % e.length, r = e[n], a = e[o];
      r && a && (i += r.x * a.y - a.x * r.y);
    }
    return Math.abs(i) / 2;
  }
  /**
   * Convex hull using Graham scan
   */
  convexHull(t) {
    const e = [...t].sort((o, r) => o.x !== r.x ? o.x - r.x : o.y - r.y), i = [];
    for (const o of e) {
      for (; i.length >= 2; ) {
        const r = i[i.length - 2], a = i[i.length - 1];
        if (r && a && this.cross(r, a, o) <= 0)
          i.pop();
        else
          break;
      }
      i.push(o);
    }
    const n = [];
    for (let o = e.length - 1; o >= 0; o--) {
      const r = e[o];
      if (r) {
        for (; n.length >= 2; ) {
          const a = n[n.length - 2], c = n[n.length - 1];
          if (a && c && this.cross(a, c, r) <= 0)
            n.pop();
          else
            break;
        }
        n.push(r);
      }
    }
    return i.pop(), n.pop(), i.concat(n);
  }
  /**
   * Cross product for convex hull
   */
  cross(t, e, i) {
    return (e.x - t.x) * (i.y - t.y) - (e.y - t.y) * (i.x - t.x);
  }
  /**
   * Calculate spatial autocorrelation
   */
  calculateSpatialAutocorrelation(t, e) {
    if (t.length < 2)
      return 0;
    const i = ["autonomy", "resources", "energy"];
    let n = 0;
    for (const o of i) {
      const r = e.map((c) => c.getProperty(o) || 0), a = this.calculatePropertyMoranI(t, r);
      n += Math.abs(a);
    }
    return n / i.length;
  }
  /**
   * Calculate Moran's I for a specific property
   */
  calculatePropertyMoranI(t, e) {
    const i = t.length;
    if (i < 2)
      return 0;
    const n = e.reduce((c, l) => c + l, 0) / i;
    let o = 0, r = 0, a = 0;
    for (let c = 0; c < i; c++) {
      for (let l = c + 1; l < i; l++)
        if (t[c] && t[l] && e[c] !== void 0 && e[l] !== void 0) {
          const h = t[c].x - t[l].x, d = t[c].y - t[l].y, u = Math.sqrt(h * h + d * d), f = u > 0 ? 1 / u : 0;
          o += f * (e[c] - n) * (e[l] - n), a += f;
        }
      e[c] !== void 0 && (r += Math.pow(e[c] - n, 2));
    }
    return r > 0 ? i / a * (o / r) : 0;
  }
  /**
   * Calculate trend from time series data
   */
  calculateTrend(t) {
    if (t.length < 2)
      return 0;
    const e = t.length, i = (e - 1) / 2, n = t.reduce((a, c) => a + c, 0) / e;
    let o = 0, r = 0;
    for (let a = 0; a < e; a++)
      o += (a - i) * ((t[a] ?? 0) - n), r += Math.pow(a - i, 2);
    return r > 0 ? o / r : 0;
  }
  /**
   * Get empty spatial metrics
   */
  getEmptySpatialMetrics() {
    return {
      dispersion: 0,
      clustering: 0,
      nearestNeighborIndex: 0,
      ripleyK: [],
      moranI: 0,
      giniCoefficient: 0,
      quadratCounts: [],
      hotspots: [],
      convexHullArea: 0,
      spatialAutocorrelation: 0
    };
  }
}
class xu extends st {
  constructor(t) {
    super(), this.presets = /* @__PURE__ */ new Map(), this.validationErrors = [], this.schema = this.createDefaultSchema(), this.config = this.createDefaultConfig(), t && this.updateConfig(t), this.loadPresets();
  }
  createDefaultConfig() {
    return {
      simulation: {
        maxSteps: 1e3,
        stepInterval: 100,
        autoStart: !1
      },
      agents: {
        initialCount: 50,
        maxCount: 200,
        defaultProperties: {
          autonomy: 50,
          resources: 100,
          type: "default"
        },
        spawnRate: 0.1,
        despawnConditions: {
          minResources: 0,
          maxAge: 1e3
        }
      },
      environment: {
        type: "continuous",
        width: 800,
        height: 600,
        boundaries: "wrap",
        zones: []
      },
      network: {
        enableNetworking: !0,
        maxConnections: 5,
        connectionTypes: ["supportive", "exploitative", "economic"],
        formationRules: {
          proximityThreshold: 50,
          autonomyDifference: 30
        },
        decayRate: 0.01
      },
      visualization: {
        enabled: !0,
        fps: 60,
        canvas: {
          width: 800,
          height: 600,
          backgroundColor: "#f0f0f0"
        },
        agents: {
          showTrails: !0,
          trailLength: 20,
          showConnections: !0,
          showProperties: !1
        },
        effects: {
          animations: !0,
          particles: !0,
          heatMaps: !1
        }
      },
      dataCollection: {
        enabled: !0,
        collectInterval: 100,
        maxDataPoints: 1e4,
        enableAgentTracking: !0,
        enableNetworkMetrics: !0,
        customMetrics: []
      },
      export: {
        format: "csv",
        includeTimestamps: !0,
        includeMetadata: !0,
        precision: 4
      }
    };
  }
  createDefaultSchema() {
    return {
      version: "1.0.0",
      parameters: [
        // Simulation parameters
        {
          key: "simulation.maxSteps",
          type: "number",
          defaultValue: 1e3,
          min: 1,
          max: 1e4,
          step: 1,
          description: "Maximum number of simulation steps",
          category: "Simulation"
        },
        {
          key: "simulation.stepInterval",
          type: "number",
          defaultValue: 100,
          min: 1,
          max: 1e3,
          step: 1,
          description: "Interval between steps in milliseconds",
          category: "Simulation"
        },
        {
          key: "simulation.autoStart",
          type: "boolean",
          defaultValue: !1,
          description: "Automatically start simulation when loaded",
          category: "Simulation"
        },
        // Agent parameters
        {
          key: "agents.initialCount",
          type: "number",
          defaultValue: 50,
          min: 1,
          max: 1e3,
          step: 1,
          description: "Initial number of agents",
          category: "Agents"
        },
        {
          key: "agents.maxCount",
          type: "number",
          defaultValue: 200,
          min: 1,
          max: 1e3,
          step: 1,
          description: "Maximum number of agents",
          category: "Agents"
        },
        {
          key: "agents.defaultProperties.autonomy",
          type: "number",
          defaultValue: 50,
          min: 0,
          max: 100,
          step: 1,
          description: "Default autonomy level for new agents",
          category: "Agents"
        },
        {
          key: "agents.defaultProperties.resources",
          type: "number",
          defaultValue: 100,
          min: 0,
          max: 1e3,
          step: 1,
          description: "Default resource level for new agents",
          category: "Agents"
        },
        // Environment parameters
        {
          key: "environment.type",
          type: "string",
          defaultValue: "continuous",
          options: ["continuous", "grid"],
          description: "Type of environment space",
          category: "Environment"
        },
        {
          key: "environment.width",
          type: "number",
          defaultValue: 800,
          min: 100,
          max: 2e3,
          step: 10,
          description: "Environment width",
          category: "Environment"
        },
        {
          key: "environment.height",
          type: "number",
          defaultValue: 600,
          min: 100,
          max: 2e3,
          step: 10,
          description: "Environment height",
          category: "Environment"
        },
        {
          key: "environment.boundaries",
          type: "string",
          defaultValue: "wrap",
          options: ["wrap", "bounce", "open"],
          description: "Boundary behavior",
          category: "Environment"
        },
        // Network parameters
        {
          key: "network.enableNetworking",
          type: "boolean",
          defaultValue: !0,
          description: "Enable agent networking",
          category: "Network"
        },
        {
          key: "network.maxConnections",
          type: "number",
          defaultValue: 5,
          min: 1,
          max: 20,
          step: 1,
          description: "Maximum connections per agent",
          category: "Network"
        },
        {
          key: "network.decayRate",
          type: "number",
          defaultValue: 0.01,
          min: 0,
          max: 1,
          step: 0.01,
          description: "Connection decay rate per step",
          category: "Network"
        },
        // Visualization parameters
        {
          key: "visualization.fps",
          type: "number",
          defaultValue: 60,
          min: 1,
          max: 120,
          step: 1,
          description: "Target frames per second",
          category: "Visualization"
        },
        {
          key: "visualization.agents.showTrails",
          type: "boolean",
          defaultValue: !0,
          description: "Show agent movement trails",
          category: "Visualization"
        },
        {
          key: "visualization.agents.trailLength",
          type: "number",
          defaultValue: 20,
          min: 1,
          max: 100,
          step: 1,
          description: "Length of agent trails",
          category: "Visualization"
        },
        {
          key: "visualization.agents.showConnections",
          type: "boolean",
          defaultValue: !0,
          description: "Show agent connections",
          category: "Visualization"
        },
        // Data collection parameters
        {
          key: "dataCollection.collectInterval",
          type: "number",
          defaultValue: 100,
          min: 10,
          max: 1e3,
          step: 10,
          description: "Data collection interval in milliseconds",
          category: "Data Collection"
        },
        {
          key: "dataCollection.maxDataPoints",
          type: "number",
          defaultValue: 1e4,
          min: 100,
          max: 1e5,
          step: 100,
          description: "Maximum data points to store",
          category: "Data Collection"
        }
      ],
      presets: {}
    };
  }
  loadPresets() {
    this.presets.set("educational", {
      agents: {
        initialCount: 30,
        maxCount: 50,
        defaultProperties: {
          autonomy: 40,
          resources: 80,
          type: "student"
        },
        spawnRate: 0,
        despawnConditions: {}
      },
      visualization: {
        enabled: !0,
        fps: 30,
        canvas: {
          width: 800,
          height: 600,
          backgroundColor: "#ffffff"
        },
        agents: {
          showTrails: !0,
          trailLength: 15,
          showConnections: !0,
          showProperties: !0
        },
        effects: {
          animations: !0,
          particles: !1,
          heatMaps: !0
        }
      },
      dataCollection: {
        enabled: !0,
        collectInterval: 200,
        maxDataPoints: 1e3,
        enableAgentTracking: !0,
        enableNetworkMetrics: !0,
        customMetrics: []
      }
    }), this.presets.set("performance", {
      agents: {
        initialCount: 100,
        maxCount: 500,
        defaultProperties: {},
        spawnRate: 0,
        despawnConditions: {}
      },
      visualization: {
        enabled: !0,
        fps: 120,
        canvas: {
          width: 800,
          height: 600,
          backgroundColor: "#000000"
        },
        agents: {
          showTrails: !1,
          trailLength: 0,
          showConnections: !1,
          showProperties: !1
        },
        effects: {
          animations: !1,
          particles: !1,
          heatMaps: !1
        }
      },
      dataCollection: {
        enabled: !0,
        collectInterval: 50,
        maxDataPoints: 1e4,
        enableAgentTracking: !1,
        enableNetworkMetrics: !1,
        customMetrics: []
      }
    }), this.presets.set("research", {
      simulation: {
        maxSteps: 5e3,
        stepInterval: 100,
        autoStart: !1
      },
      agents: {
        initialCount: 75,
        maxCount: 150,
        defaultProperties: {},
        spawnRate: 0,
        despawnConditions: {}
      },
      dataCollection: {
        enabled: !0,
        collectInterval: 10,
        maxDataPoints: 5e4,
        enableAgentTracking: !0,
        enableNetworkMetrics: !0,
        customMetrics: []
      },
      export: {
        format: "csv",
        includeTimestamps: !0,
        includeMetadata: !0,
        precision: 6
      }
    });
  }
  // Configuration management methods
  getConfig() {
    return JSON.parse(JSON.stringify(this.config));
  }
  updateConfig(t) {
    try {
      const e = this.deepMerge(this.config, t), i = this.validateConfig(e);
      if (i.isValid) {
        const n = this.getConfig();
        return this.config = e, this.emit("config:updated", { oldConfig: n, newConfig: this.getConfig() }), !0;
      } else
        return this.validationErrors = i.errors, this.emit("config:validation-error", i.errors), !1;
    } catch (e) {
      return this.emit("config:error", e), !1;
    }
  }
  setParameter(t, e) {
    const i = this.schema.parameters.find((c) => c.key === t);
    if (!i)
      this.schema.parameters.push({
        key: t,
        type: typeof e,
        defaultValue: e,
        description: `Dynamic parameter: ${t}`,
        category: "custom"
      });
    else {
      const c = this.validateParameter(i, e);
      if (!c.isValid)
        return this.emit("config:validation-error", c.errors), !1;
    }
    const n = t.split(".");
    let o = this.config;
    for (let c = 0; c < n.length - 1; c++) {
      const l = n[c];
      l && (l in o || (o[l] = {}), o = o[l]);
    }
    const r = n[n.length - 1];
    if (!r)
      return !1;
    const a = o[r];
    return o[r] = e, this.emit("parameter:updated", { key: t, oldValue: a, newValue: e }), !0;
  }
  getParameter(t) {
    const e = t.split(".");
    let i = this.config;
    for (const n of e)
      if (i && typeof i == "object" && n in i)
        i = i[n];
      else
        return;
    return i;
  }
  loadPreset(t) {
    const e = this.presets.get(t);
    return e ? this.updateConfig(e) : (this.emit("config:error", `Unknown preset: ${t}`), !1);
  }
  savePreset(t, e) {
    const i = e || this.getConfig();
    this.presets.set(t, i), this.emit("preset:saved", { name: t, config: i });
  }
  getAvailablePresets() {
    return Array.from(this.presets.keys());
  }
  // Validation methods
  validateConfig(t) {
    const e = [];
    return typeof t != "object" ? (e.push("Configuration must be an object"), { isValid: !1, errors: e }) : (this.schema.parameters.forEach((i) => {
      const n = this.getNestedValue(t, i.key), o = this.validateParameter(i, n);
      o.isValid || e.push(...o.errors);
    }), t.agents?.initialCount > t.agents?.maxCount && e.push("Initial agent count cannot exceed maximum agent count"), t.visualization?.agents?.trailLength > 100 && e.push("Trail length cannot exceed 100 for performance reasons"), { isValid: e.length === 0, errors: e });
  }
  validateParameter(t, e) {
    const i = [];
    if (e == null && (e = t.defaultValue), typeof e !== t.type)
      return i.push(
        `Parameter ${t.key} must be of type ${t.type}, got ${typeof e}`
      ), { isValid: !1, errors: i };
    if (t.type === "number" && (t.min !== void 0 && e < t.min && i.push(
      `Parameter ${t.key} must be at least ${t.min}, got ${e}`
    ), t.max !== void 0 && e > t.max && i.push(
      `Parameter ${t.key} must be at most ${t.max}, got ${e}`
    )), t.options && !t.options.includes(e) && i.push(
      `Parameter ${t.key} must be one of: ${t.options.join(", ")}`
    ), t.validation) {
      const n = t.validation(e);
      n !== !0 && i.push(
        typeof n == "string" ? n : `Invalid value for ${t.key}`
      );
    }
    return { isValid: i.length === 0, errors: i };
  }
  // Export/Import methods
  exportConfig(t = "json") {
    return t === "json" ? JSON.stringify(this.config, null, 2) : this.objectToYaml(this.config);
  }
  importConfig(t, e = "json") {
    try {
      let i;
      return e === "json" ? i = JSON.parse(t) : i = this.yamlToObject(t), this.updateConfig(i);
    } catch (i) {
      return this.emit("config:error", `Failed to import configuration: ${i}`), !1;
    }
  }
  // Utility methods
  deepMerge(t, e) {
    const i = { ...t };
    for (const n in e)
      e[n] && typeof e[n] == "object" && !Array.isArray(e[n]) ? i[n] = this.deepMerge(t[n] || {}, e[n]) : i[n] = e[n];
    return i;
  }
  getNestedValue(t, e) {
    return e.split(".").reduce((i, n) => i?.[n], t);
  }
  objectToYaml(t, e = 0) {
    let i = "";
    const n = "  ".repeat(e);
    for (const [o, r] of Object.entries(t))
      typeof r == "object" && r !== null && !Array.isArray(r) ? (i += `${n}${o}:
`, i += this.objectToYaml(r, e + 1)) : Array.isArray(r) ? (i += `${n}${o}:
`, r.forEach((a) => {
        i += `${n}  - ${a}
`;
      })) : i += `${n}${o}: ${r}
`;
    return i;
  }
  yamlToObject(t) {
    const e = t.split(`
`), i = {}, n = [i];
    return e.forEach((o) => {
      if (o.trim() === "" || o.trim().startsWith("#"))
        return;
      const r = o.trim();
      if (r.includes(":")) {
        const a = r.split(":").map((d) => d.trim()), c = a[0], l = a[1];
        if (!c)
          return;
        const h = n[n.length - 1];
        if (!h)
          return;
        if (!l || l === "") {
          const d = {};
          h[c] = d, n.push(d);
        } else
          h[c] = this.parseValue(l);
      }
    }), i;
  }
  parseValue(t) {
    return t === "true" ? !0 : t === "false" ? !1 : t === "null" ? null : isNaN(Number(t)) ? t : Number(t);
  }
  // Public getters
  getSchema() {
    return JSON.parse(JSON.stringify(this.schema));
  }
  getValidationErrors() {
    return [...this.validationErrors];
  }
  getParameterDefinition(t) {
    return this.schema.parameters.find((e) => e.key === t);
  }
  getParametersByCategory() {
    const t = {};
    return this.schema.parameters.forEach((e) => {
      const i = e.category || "uncategorized";
      t[i] || (t[i] = []), t[i]?.push(e);
    }), t;
  }
}
class wu extends st {
  constructor(t, e, i, n = {}) {
    super(), this.tuningParameters = /* @__PURE__ */ new Map(), this.tuningTargets = [], this.experiments = [], this.bestExperiment = null, this.isRunning = !1, this.currentIteration = 0, this.startTime = 0, this.configManager = t, this.dataCollector = e, this.statisticsEngine = i, this.config = {
      algorithm: "random",
      maxIterations: 100,
      maxRuntime: 3e5,
      // 5 minutes
      convergenceThreshold: 1e-3,
      parallelRuns: 1,
      stepsPerExperiment: 200,
      ...n
    };
  }
  // Parameter management
  addTuningParameter(t, e, i, n = 1) {
    const o = this.configManager.getParameterDefinition(t);
    if (!o)
      throw new Error(`Parameter ${t} not found in configuration schema`);
    if (o.type !== "number")
      throw new Error(`Parameter ${t} must be numeric for tuning`);
    const r = this.configManager.getParameter(t) || o.defaultValue;
    this.tuningParameters.set(t, {
      key: t,
      min: Math.max(e, o.min || Number.MIN_SAFE_INTEGER),
      max: Math.min(i, o.max || Number.MAX_SAFE_INTEGER),
      step: n,
      current: r
    }), this.emit("parameter:added", { key: t, min: e, max: i, step: n, current: r });
  }
  removeTuningParameter(t) {
    this.tuningParameters.delete(t), this.emit("parameter:removed", { key: t });
  }
  addTuningTarget(t) {
    this.tuningTargets.push(t), this.emit("target:added", t);
  }
  removeTuningTarget(t) {
    const e = this.tuningTargets.findIndex((i) => i.metric === t);
    if (e >= 0) {
      const i = this.tuningTargets.splice(e, 1)[0];
      this.emit("target:removed", i);
    }
  }
  // Tuning execution
  async startTuning() {
    if (this.isRunning)
      throw new Error("Tuning is already running");
    if (this.tuningParameters.size === 0)
      throw new Error("No tuning parameters defined");
    if (this.tuningTargets.length === 0)
      throw new Error("No tuning targets defined");
    this.isRunning = !0, this.currentIteration = 0, this.startTime = Date.now(), this.experiments = [], this.bestExperiment = null, this.emit("tuning:started", {
      algorithm: this.config.algorithm,
      parameters: Array.from(this.tuningParameters.keys()),
      targets: this.tuningTargets.map((t) => t.metric)
    });
    try {
      switch (this.config.algorithm) {
        case "grid":
          await this.runGridSearch();
          break;
        case "random":
          await this.runRandomSearch();
          break;
        case "genetic":
          await this.runGeneticAlgorithm();
          break;
        case "bayesian":
          await this.runBayesianOptimization();
          break;
        default:
          throw new Error(`Unknown tuning algorithm: ${this.config.algorithm}`);
      }
    } catch (t) {
      throw this.emit("tuning:error", t), t;
    } finally {
      this.isRunning = !1, this.emit("tuning:completed", {
        bestExperiment: this.bestExperiment,
        totalExperiments: this.experiments.length,
        runtime: Date.now() - this.startTime
      });
    }
    return this.bestExperiment;
  }
  stopTuning() {
    this.isRunning = !1, this.emit("tuning:stopped");
  }
  // Algorithm implementations
  async runGridSearch() {
    const t = Array.from(this.tuningParameters.keys()), e = t.map((o) => {
      const r = this.tuningParameters.get(o), a = [];
      for (let c = r.min; c <= r.max; c += r.step)
        a.push(c);
      return a;
    }), i = e.reduce(
      (o, r) => o * r.length,
      1
    );
    i > this.config.maxIterations && this.emit(
      "tuning:warning",
      `Grid search would require ${i} experiments, limiting to ${this.config.maxIterations}`
    );
    const n = this.generateGridCombinations(
      e,
      t
    );
    for (const o of n.slice(
      0,
      this.config.maxIterations
    )) {
      if (!this.isRunning || this.shouldStop())
        break;
      await this.runExperiment(o), this.currentIteration++;
    }
  }
  async runRandomSearch() {
    for (; this.isRunning && this.currentIteration < this.config.maxIterations && !this.shouldStop(); ) {
      const t = this.generateRandomParameters();
      await this.runExperiment(t), this.currentIteration++;
    }
  }
  async runGeneticAlgorithm() {
    const t = Math.min(20, this.config.maxIterations), e = Math.floor(this.config.maxIterations / t);
    let i = [];
    for (let n = 0; n < t; n++)
      i.push(this.generateRandomParameters());
    for (let n = 0; n < e && this.isRunning && !this.shouldStop(); n++) {
      const o = [];
      for (const c of i) {
        if (!this.isRunning || this.shouldStop())
          break;
        const l = await this.runExperiment(c);
        o.push({
          parameters: c,
          score: l.score
        }), this.currentIteration++;
      }
      if (!this.isRunning || this.shouldStop())
        break;
      o.sort((c, l) => l.score - c.score);
      const r = o.slice(
        0,
        Math.floor(t * 0.2)
      ), a = [];
      for (r.forEach((c) => {
        a.push({ ...c.parameters });
      }); a.length < t; ) {
        const c = this.tournamentSelection(o), l = this.tournamentSelection(o), h = this.crossover(
          c.parameters,
          l.parameters
        );
        this.mutate(h), a.push(h);
      }
      i = a, this.emit("tuning:generation", {
        generation: n,
        bestScore: o[0]?.score,
        averageScore: o.reduce((c, l) => c + l.score, 0) / o.length
      });
    }
  }
  async runBayesianOptimization() {
    const t = Math.min(
      10,
      Math.floor(this.config.maxIterations * 0.2)
    );
    for (let e = 0; e < t && this.isRunning && !this.shouldStop(); e++) {
      const i = this.generateRandomParameters();
      await this.runExperiment(i), this.currentIteration++;
    }
    for (; this.isRunning && this.currentIteration < this.config.maxIterations && !this.shouldStop(); ) {
      const e = this.generateAcquisitionParameters();
      await this.runExperiment(e), this.currentIteration++;
    }
  }
  // Experiment execution
  async runExperiment(t) {
    const e = `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, i = this.configManager.getConfig();
    Object.entries(t).forEach(([a, c]) => {
      this.configManager.setParameter(a, c);
    }), this.dataCollector.reset(), this.statisticsEngine.reset(), this.dataCollector.startCollection(), await this.simulateSteps(this.config.stepsPerExperiment), this.dataCollector.stopCollection();
    const n = this.collectExperimentResults(), o = this.calculateScore(n), r = {
      id: e,
      parameters: { ...t },
      results: n,
      score: o,
      timestamp: Date.now()
    };
    return this.experiments.push(r), (!this.bestExperiment || o > this.bestExperiment.score) && (this.bestExperiment = r, this.emit("tuning:new-best", r)), this.configManager.updateConfig(i), this.emit("tuning:experiment-complete", r), r;
  }
  async simulateSteps(t) {
    return new Promise((e) => {
      setTimeout(e, 100);
    });
  }
  collectExperimentResults() {
    const t = {};
    return this.tuningTargets.forEach((e) => {
      const i = this.statisticsEngine.getStatistic(
        "simulation",
        e.metric
      );
      if (i)
        t[e.metric] = i.value;
      else {
        const n = this.dataCollector.getTimeSeries(e.metric);
        if (n.length > 0) {
          const o = n[n.length - 1];
          t[e.metric] = o?.value ?? 0;
        } else
          t[e.metric] = 0;
      }
    }), t;
  }
  calculateScore(t) {
    let e = 0, i = 0;
    return this.tuningTargets.forEach((n) => {
      const o = t[n.metric];
      if (o === void 0)
        return;
      let r = 0;
      switch (n.target) {
        case "maximize":
          r = o;
          break;
        case "minimize":
          r = -o;
          break;
        case "target":
          n.targetValue !== void 0 && (r = -Math.abs(o - n.targetValue));
          break;
      }
      e += r * n.weight, i += n.weight;
    }), i > 0 ? e / i : 0;
  }
  // Utility methods for algorithms
  generateRandomParameters() {
    const t = {};
    return this.tuningParameters.forEach((e, i) => {
      const n = e.max - e.min, o = Math.floor(n / e.step), r = Math.floor(Math.random() * (o + 1));
      t[i] = e.min + r * e.step;
    }), t;
  }
  generateGridCombinations(t, e) {
    const i = [], n = (o, r) => {
      if (o === t.length) {
        i.push({ ...r });
        return;
      }
      const a = t[o], c = e[o];
      a && c !== void 0 && a.forEach((l) => {
        r[c] = l, n(o + 1, r);
      });
    };
    return n(0, {}), i;
  }
  generateAcquisitionParameters() {
    if (this.bestExperiment && Math.random() > 0.3) {
      const t = {};
      return this.tuningParameters.forEach((e, i) => {
        const n = this.bestExperiment.parameters[i] ?? e.min, o = (Math.random() - 0.5) * e.step * 3, r = Math.max(
          e.min,
          Math.min(e.max, n + o)
        );
        t[i] = Math.round(r / e.step) * e.step;
      }), t;
    } else
      return this.generateRandomParameters();
  }
  tournamentSelection(t) {
    const e = Math.min(3, t.length), i = [];
    for (let n = 0; n < e; n++) {
      const o = Math.floor(Math.random() * t.length), r = t[o];
      r && i.push(r);
    }
    return i.sort((n, o) => (o?.score ?? 0) - (n?.score ?? 0)), i[0] ?? { parameters: {}, score: 0 };
  }
  crossover(t, e) {
    const i = {};
    return Object.keys(t).forEach((n) => {
      const o = t[n], r = e[n];
      i[n] = Math.random() > 0.5 ? o ?? 0 : r ?? 0;
    }), i;
  }
  mutate(t) {
    Object.keys(t).forEach((i) => {
      if (Math.random() < 0.1) {
        const n = this.tuningParameters.get(i), o = n.max - n.min, r = (Math.random() - 0.5) * o * 0.1, a = t[i] ?? n.min, c = Math.max(
          n.min,
          Math.min(n.max, a + r)
        );
        t[i] = Math.round(c / n.step) * n.step;
      }
    });
  }
  shouldStop() {
    return Date.now() - this.startTime >= this.config.maxRuntime || this.hasConverged();
  }
  hasConverged() {
    if (this.experiments.length < 10)
      return !1;
    const t = this.experiments.slice(-10).map((n) => n.score), e = t.reduce((n, o) => n + o, 0) / t.length, i = t.reduce((n, o) => n + Math.pow(o - e, 2), 0) / t.length;
    return Math.sqrt(i) < this.config.convergenceThreshold;
  }
  // Public API methods
  getTuningStatus() {
    return {
      isRunning: this.isRunning,
      currentIteration: this.currentIteration,
      maxIterations: this.config.maxIterations,
      runtime: this.isRunning ? Date.now() - this.startTime : 0,
      bestScore: this.bestExperiment?.score,
      experimentsCount: this.experiments.length
    };
  }
  getExperiments() {
    return [...this.experiments];
  }
  getBestExperiment() {
    return this.bestExperiment;
  }
  applyBestParameters() {
    return this.bestExperiment ? (Object.entries(this.bestExperiment.parameters).forEach(([t, e]) => {
      this.configManager.setParameter(t, e);
    }), this.emit("parameters:applied", this.bestExperiment.parameters), !0) : !1;
  }
  exportResults() {
    return {
      config: { ...this.config },
      parameters: Array.from(this.tuningParameters.entries()).map(
        ([t, e]) => ({ ...e, key: t })
      ),
      targets: [...this.tuningTargets],
      experiments: [...this.experiments],
      bestExperiment: this.bestExperiment,
      summary: {
        totalExperiments: this.experiments.length,
        bestScore: this.bestExperiment?.score || null,
        convergenceReached: this.hasConverged()
      }
    };
  }
}
class vu {
  /**
   * Clamp a value between min and max
   */
  static clamp(t, e, i) {
    return Math.min(Math.max(t, e), i);
  }
  /**
   * Linear interpolation between two values
   */
  static lerp(t, e, i) {
    return t + (e - t) * i;
  }
  /**
   * Map a value from one range to another
   */
  static map(t, e, i, n, o) {
    return n + (t - e) * (o - n) / (i - e);
  }
  /**
   * Convert degrees to radians
   */
  static degToRad(t) {
    return t * Math.PI / 180;
  }
  /**
   * Convert radians to degrees
   */
  static radToDeg(t) {
    return t * 180 / Math.PI;
  }
  /**
   * Calculate distance between two points
   */
  static distance(t, e, i, n) {
    const o = i - t, r = n - e;
    return Math.sqrt(o * o + r * r);
  }
  /**
   * Calculate squared distance (faster than distance for comparisons)
   */
  static distanceSquared(t, e, i, n) {
    const o = i - t, r = n - e;
    return o * o + r * r;
  }
  /**
   * Generate random number between min and max
   */
  static random(t = 0, e = 1) {
    return t + R() * (e - t);
  }
  /**
   * Generate random integer between min and max (inclusive)
   */
  static randomInt(t, e) {
    return Math.floor(R() * (e - t + 1)) + t;
  }
  /**
   * Generate random boolean
   */
  static randomBoolean(t = 0.5) {
    return R() < t;
  }
  /**
   * Generate random number from normal distribution (Box-Muller transform)
   */
  static randomNormal(t = 0, e = 1) {
    let i = 0, n = 0;
    for (; i === 0; )
      i = R();
    for (; n === 0; )
      n = R();
    return Math.sqrt(-2 * Math.log(i)) * Math.cos(2 * Math.PI * n) * e + t;
  }
  /**
   * Select random element from array
   */
  static randomChoice(t) {
    if (t.length === 0)
      throw new Error("Cannot select from empty array");
    return t[Math.floor(R() * t.length)];
  }
  /**
   * Shuffle array in place (Fisher-Yates algorithm)
   */
  static shuffle(t) {
    for (let e = t.length - 1; e > 0; e--) {
      const i = Math.floor(R() * (e + 1)), n = t[e];
      t[e] = t[i], t[i] = n;
    }
    return t;
  }
  /**
   * Calculate weighted random selection
   */
  static weightedRandom(t, e) {
    if (t.length !== e.length)
      throw new Error("Items and weights arrays must have the same length");
    const i = e.reduce((o, r) => o + r, 0);
    let n = R() * i;
    for (let o = 0; o < t.length; o++) {
      const r = e[o];
      if (r !== void 0 && (n -= r, n <= 0))
        return t[o];
    }
    return t[t.length - 1];
  }
  /**
   * Check if point is inside circle
   */
  static pointInCircle(t, e, i, n, o) {
    return this.distanceSquared(t, e, i, n) <= o * o;
  }
  /**
   * Check if point is inside rectangle
   */
  static pointInRect(t, e, i, n, o, r) {
    return t >= i && t <= i + o && e >= n && e <= n + r;
  }
  /**
   * Calculate angle between two points
   */
  static angleBetween(t, e, i, n) {
    return Math.atan2(n - e, i - t);
  }
  /**
   * Normalize angle to [0, 2π] range
   */
  static normalizeAngle(t) {
    for (; t < 0; )
      t += 2 * Math.PI;
    for (; t >= 2 * Math.PI; )
      t -= 2 * Math.PI;
    return t;
  }
  /**
   * Calculate shortest angular difference between two angles
   */
  static angleDifference(t, e) {
    let i = e - t;
    for (; i > Math.PI; )
      i -= 2 * Math.PI;
    for (; i < -Math.PI; )
      i += 2 * Math.PI;
    return i;
  }
  /**
   * Round number to specified decimal places
   */
  static round(t, e = 0) {
    const i = Math.pow(10, e);
    return Math.round(t * i) / i;
  }
  /**
   * Check if number is approximately equal to another
   */
  static approximately(t, e, i = 1e-10) {
    return Math.abs(t - e) < i;
  }
  /**
   * Calculate mean of array
   */
  static mean(t) {
    return t.length > 0 ? t.reduce((e, i) => e + i, 0) / t.length : 0;
  }
  /**
   * Calculate median of array
   */
  static median(t) {
    if (t.length === 0)
      return 0;
    const e = [...t].sort((n, o) => n - o), i = Math.floor(e.length / 2);
    return e.length === 0 ? 0 : e.length % 2 === 0 ? ((e[i - 1] ?? 0) + (e[i] ?? 0)) / 2 : e[i] ?? 0;
  }
  /**
   * Calculate standard deviation of array
   */
  static standardDeviation(t) {
    if (t.length === 0)
      return 0;
    const e = this.mean(t), i = t.reduce((n, o) => n + Math.pow(o - e, 2), 0) / t.length;
    return Math.sqrt(i);
  }
  /**
   * Calculate percentile of array
   */
  static percentile(t, e) {
    if (t.length === 0)
      return 0;
    const i = [...t].sort((a, c) => a - c), n = e / 100 * (i.length - 1), o = Math.floor(n), r = Math.ceil(n);
    if (n === o)
      return i[o] ?? 0;
    {
      const a = i[o] ?? 0, c = i[r] ?? 0;
      return a + (c - a) * (n - o);
    }
  }
  /**
   * Generate UUID v4
   */
  static generateUUID() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
      /[xy]/g,
      function(t) {
        const e = R() * 16 | 0;
        return (t === "x" ? e : e & 3 | 8).toString(16);
      }
    );
  }
  /**
   * Deep clone an object
   */
  static deepClone(t) {
    if (t === null || typeof t != "object")
      return t;
    if (t instanceof Date)
      return new Date(t.getTime());
    if (t instanceof Array)
      return t.map((e) => this.deepClone(e));
    if (typeof t == "object") {
      const e = {};
      for (const i in t)
        t.hasOwnProperty(i) && (e[i] = this.deepClone(t[i]));
      return e;
    }
    return t;
  }
  /**
   * Debounce function calls
   */
  static debounce(t, e) {
    let i;
    return (...n) => {
      clearTimeout(i), i = setTimeout(() => t.apply(null, n), e);
    };
  }
  /**
   * Throttle function calls
   */
  static throttle(t, e) {
    let i;
    return (...n) => {
      i || (t.apply(null, n), i = !0, setTimeout(() => i = !1, e));
    };
  }
  /**
   * Format number with specified precision
   */
  static formatNumber(t, e = 2) {
    return t.toFixed(e);
  }
  /**
   * Format number as percentage
   */
  static formatPercentage(t, e = 1) {
    return `${(t * 100).toFixed(e)}%`;
  }
  /**
   * Validate if value is a finite number
   */
  static isValidNumber(t) {
    return typeof t == "number" && isFinite(t);
  }
  /**
   * Ensure value is within bounds, wrapping if necessary
   */
  static wrap(t, e, i) {
    const n = i - e;
    if (n <= 0)
      return e;
    for (; t < e; )
      t += n;
    for (; t >= i; )
      t -= n;
    return t;
  }
  /**
   * Calculate Euclidean distance in N dimensions
   */
  static distanceND(t, e) {
    if (t.length !== e.length)
      throw new Error("Points must have the same dimensionality");
    return Math.sqrt(
      t.reduce((i, n, o) => i + Math.pow(n - (e[o] || 0), 2), 0)
    );
  }
  /**
   * Calculate Manhattan distance in N dimensions
   */
  static manhattanDistance(t, e) {
    if (t.length !== e.length)
      throw new Error("Points must have the same dimensionality");
    return t.reduce((i, n, o) => i + Math.abs(n - (e[o] || 0)), 0);
  }
}
class zn {
  /**
   * Encode complete agent state into a fixed-size vector
   * @param state Agent state to encode
   * @returns Tensorflow tensor representing the state
   */
  static encodeState(t) {
    const i = [
      this.encodePosition(t.position),
      this.encodeProperties(t.properties),
      this.encodeEnvironment(t.environment),
      this.encodeNeighbors(t.neighbors)
    ].flat();
    return L.tensor1d(i);
  }
  /**
   * Encode position into normalized coordinates
   * @param pos Position to encode
   * @returns Array of normalized x, y coordinates
   */
  static encodePosition(t) {
    const e = Math.max(0, Math.min(1, t.x / 1e3)), i = Math.max(0, Math.min(1, t.y / 1e3));
    return [e, i];
  }
  /**
   * Encode agent properties into fixed-size vector
   * @param props Agent properties map
   * @returns Array of property values, normalized to [0, 1]
   */
  static encodeProperties(t) {
    return this.PROPERTY_KEYS.map((e) => {
      const i = t[e] || 0;
      return Math.max(0, Math.min(1, i / 100));
    });
  }
  /**
   * Encode environmental context
   * @param env Environment context
   * @returns Array of environmental features
   */
  static encodeEnvironment(t) {
    const e = [];
    return t.bounds ? e.push(t.bounds.width / 1e3, t.bounds.height / 1e3) : e.push(1, 1), e.push(Math.max(0, Math.min(1, (t.localDensity || 0) / 50))), t.boundaryDistances ? e.push(
      Math.max(0, Math.min(1, t.boundaryDistances.north / 500)),
      Math.max(0, Math.min(1, t.boundaryDistances.south / 500)),
      Math.max(0, Math.min(1, t.boundaryDistances.east / 500)),
      Math.max(0, Math.min(1, t.boundaryDistances.west / 500))
    ) : e.push(0.5, 0.5, 0.5, 0.5), e.push(Math.max(0, Math.min(1, (t.currentStep || 0) / 1e3))), e;
  }
  /**
   * Encode neighboring agents into fixed-size representation
   * @param neighbors Array of neighboring agents
   * @returns Fixed-size array representing neighbor information
   */
  static encodeNeighbors(t) {
    const e = [], i = this.MAX_NEIGHBORS;
    e.push(Math.max(0, Math.min(1, t.length / i)));
    for (let n = 0; n < i; n++)
      if (n < t.length) {
        const o = t[n], r = this.encodeRelativePosition(o.position);
        e.push(...r);
        const a = this.encodeProperties(o.getAllProperties());
        e.push(...a);
        const c = Math.sqrt(
          Math.pow(o.position.x, 2) + Math.pow(o.position.y, 2)
        );
        e.push(Math.max(0, Math.min(1, c / 100)));
      } else
        e.push(...new Array(8).fill(0));
    return e;
  }
  /**
   * Encode relative position between agents
   * @param neighborPos Position of the neighbor
   * @param referencePos Reference position (default origin)
   * @returns Normalized relative position [-1, 1]
   */
  static encodeRelativePosition(t, e = { x: 0, y: 0 }) {
    const i = t.x - e.x, n = t.y - e.y, o = 200;
    return [
      Math.max(-1, Math.min(1, i / o)),
      Math.max(-1, Math.min(1, n / o))
    ];
  }
  /**
   * Calculate the total size of the encoded state vector
   * @returns Number of features in encoded state
   */
  static getStateVectorSize() {
    const e = this.PROPERTY_KEYS.length, i = 8, n = 1 + this.MAX_NEIGHBORS * 8;
    return 2 + e + i + n;
  }
  /**
   * Decode action tensor back to AgentAction interface
   * @param actionTensor Output tensor from ML model
   * @returns Decoded agent action
   */
  static decodeAction(t) {
    const e = t.dataSync();
    if (e.length >= 3) {
      const i = (e[0] - 0.5) * 20, n = (e[1] - 0.5) * 20;
      return e[2] > 0.5 && e.length > 3 ? {
        type: "INTERACT",
        parameters: {
          targetType: e[3] > 0.5 ? "help" : "resource",
          intensity: Math.max(0, Math.min(1, e[4] || 0.5))
        },
        confidence: Math.max(...e)
      } : {
        type: "MOVE",
        parameters: { dx: i, dy: n },
        confidence: Math.max(e[0], e[1])
      };
    }
    return {
      type: "MOVE",
      parameters: { dx: 0, dy: 0 },
      confidence: 0
    };
  }
  /**
   * Create a batch of state encodings for efficient processing
   * @param states Array of agent states
   * @returns Batched tensor for all states
   */
  static encodeBatch(t) {
    const e = t.map((n) => this.encodeState(n)), i = L.stack(e);
    return e.forEach((n) => n.dispose()), i;
  }
  /**
   * Validate that state contains required fields for encoding
   * @param state State to validate
   * @returns True if state is valid for encoding
   */
  static validateState(t) {
    return !!(t.position && typeof t.position.x == "number" && typeof t.position.y == "number" && t.properties && typeof t.properties == "object" && t.environment && Array.isArray(t.neighbors));
  }
}
zn.MAX_NEIGHBORS = 10;
zn.PROPERTY_KEYS = ["autonomy", "resources", "trust", "energy", "health"];
class Wd extends mo {
  constructor(t, e) {
    super(t, e), this.predictionHistory = [], this.maxHistoryLength = 50, this.fallbackEnabled = !0, this.performanceMetrics = {
      predictionCount: 0,
      avgPredictionTime: 0,
      errorCount: 0,
      lastPredictionTime: 0
    }, this.setProperty("mlEnabled", 1), this.setProperty("predictionConfidence", 0), this.setProperty("fallbackMode", 0);
  }
  /**
   * Load a behavior model for this agent
   * @param model ML behavior model to use
   */
  async loadBehaviorModel(t) {
    try {
      this.behaviorModel && this.behaviorModel.dispose(), this.behaviorModel = t, this.setProperty("mlEnabled", 1), this.setProperty("fallbackMode", 0), this.emit("modelLoaded", { agentId: this.id, modelLoaded: !0 });
    } catch (e) {
      throw console.warn(`Failed to load ML model for agent ${this.id}:`, e), this.setProperty("mlEnabled", 0), this.setProperty("fallbackMode", 1), e;
    }
  }
  /**
   * Set the action run when there is no model answer to act on (NSMnumTable sets each row's "don't know" action)
   */
  setFallbackAction(t) {
    this.fallbackAction = t;
  }
  /**
   * Remove the current behavior model
   */
  removeBehaviorModel() {
    this.behaviorModel && (this.behaviorModel.dispose(), this.behaviorModel = null), this.setProperty("mlEnabled", 0), this.setProperty("fallbackMode", 1), this.predictionHistory = [], this.emit("modelRemoved", { agentId: this.id });
  }
  /**
   * Main step function with ML prediction
   */
  async step() {
    if (this.behaviorModel && this.getProperty("mlEnabled"))
      try {
        await this.stepWithML();
      } catch (t) {
        console.warn(`ML prediction failed for agent ${this.id}:`, t), this.performanceMetrics.errorCount++, this.fallbackEnabled && (this.setProperty("fallbackMode", 1), this.stepWithoutML());
      }
    else
      this.stepWithoutML();
    this.setProperty("predictionConfidence", this.getLastPredictionConfidence()), this.setProperty("errorRate", this.getErrorRate());
  }
  /**
   * Execute step using ML model
   */
  async stepWithML() {
    const t = performance.now(), e = this.getCurrentState();
    if (!zn.validateState(e))
      throw new Error("Invalid state for ML prediction");
    const i = await this.behaviorModel.predict(e), n = performance.now() - t;
    this.updatePerformanceMetrics(n), await this.executeAction(i), this.addToHistory(i), this.setProperty("fallbackMode", 0), this.emit("mlPrediction", {
      agentId: this.id,
      action: i,
      predictionTime: n,
      confidence: i.confidence || 0
    });
  }
  /**
   * Execute step without ML (fallback behavior)
   */
  stepWithoutML() {
    const t = this.fallbackAction ?? {
      type: "MOVE",
      parameters: { dx: (R() - 0.5) * 10, dy: (R() - 0.5) * 10 },
      confidence: 0.1
    };
    this.executeAction(t), this.addToHistory(t), this.emit("fallbackUsed", { agentId: this.id, action: t });
  }
  /**
   * The agent's current state, as its model reads it: public so a run's situations can be kept for keying
   */
  getCurrentState() {
    const t = {
      bounds: { width: 1e3, height: 1e3 },
      // Default bounds
      currentStep: this.getProperty("step") || 0,
      localDensity: this.getLocalDensity(),
      boundaryDistances: this.getBoundaryDistances()
    }, e = {}, i = this.getAllProperties();
    for (const [n, o] of Object.entries(i))
      typeof o == "number" && (e[n] = o);
    return {
      position: this.position,
      properties: e,
      environment: t,
      neighbors: this.getNeighbors(),
      actionHistory: this.predictionHistory.slice(-5)
      // Last 5 actions
    };
  }
  /**
   * Execute a predicted action
   */
  async executeAction(t) {
    try {
      switch (t.type) {
        case "MOVE":
          this.executeMovement(t);
          break;
        case "INTERACT":
          this.executeInteraction(t);
          break;
        case "CHANGE_PROPERTY":
          this.executePropertyChange(t);
          break;
        case "CUSTOM":
          this.executeCustomAction(t);
          break;
        default:
          console.warn(`Unknown action type: ${t.type}`);
      }
    } catch (e) {
      throw console.warn(`Failed to execute action for agent ${this.id}:`, e), e;
    }
  }
  /**
   * Execute movement action
   */
  executeMovement(t) {
    const { dx: e = 0, dy: i = 0 } = t.parameters, n = this.position.x + e, o = this.position.y + i, r = 1e3, a = 1e3, c = {
      x: Math.max(0, Math.min(r, n)),
      y: Math.max(0, Math.min(a, o))
    };
    this.setPosition(c), this.setProperty("x", c.x), this.setProperty("y", c.y);
  }
  /**
   * Execute interaction action
   */
  executeInteraction(t) {
    const { targetType: e, intensity: i = 0.5 } = t.parameters, n = this.getNeighbors();
    if (n.length > 0) {
      const o = n[0];
      o && this.emit("agentInteraction", {
        source: this.id,
        target: o.id,
        type: e,
        intensity: i
      });
      const r = this.getProperty("energy") || 50;
      this.setProperty("energy", Math.max(0, r - i * 5));
    }
  }
  /**
   * Execute property change action
   */
  executePropertyChange(t) {
    const { property: e, delta: i = 0, absolute: n } = t.parameters;
    if (n !== void 0)
      this.setProperty(e, n);
    else {
      const o = this.getProperty(e) || 0;
      this.setProperty(e, o + i);
    }
  }
  /**
   * Execute custom action (for domain-specific extensions)
   */
  executeCustomAction(t) {
    this.emit("customAction", {
      agentId: this.id,
      action: t.parameters,
      confidence: t.confidence
    });
  }
  /**
   * Add action to prediction history
   */
  addToHistory(t) {
    this.predictionHistory.push(t), this.predictionHistory.length > this.maxHistoryLength && this.predictionHistory.shift();
  }
  /**
   * Update performance metrics
   */
  updatePerformanceMetrics(t) {
    this.performanceMetrics.predictionCount++, this.performanceMetrics.lastPredictionTime = t;
    const e = this.performanceMetrics.predictionCount, i = this.performanceMetrics.avgPredictionTime;
    this.performanceMetrics.avgPredictionTime = (i * (e - 1) + t) / e;
  }
  /**
   * Get neighbors from environment
   */
  getNeighbors() {
    return [];
  }
  /**
   * Calculate local agent density
   */
  getLocalDensity() {
    const t = this.getNeighbors(), e = Math.PI * 50 * 50;
    return t.length / e * 1e4;
  }
  /**
   * Calculate distances to environment boundaries
   */
  getBoundaryDistances() {
    const t = { width: 1e3, height: 1e3 };
    return {
      north: t.height - this.position.y,
      south: this.position.y,
      east: t.width - this.position.x,
      west: this.position.x
    };
  }
  /**
   * Get confidence of last prediction
   */
  getLastPredictionConfidence() {
    return this.predictionHistory.length === 0 ? 0 : this.predictionHistory[this.predictionHistory.length - 1]?.confidence || 0;
  }
  /**
   * Calculate error rate
   */
  getErrorRate() {
    const t = this.performanceMetrics.predictionCount + this.performanceMetrics.errorCount;
    return t > 0 ? this.performanceMetrics.errorCount / t : 0;
  }
  /**
   * Get performance metrics
   */
  getPerformanceMetrics() {
    return {
      ...this.performanceMetrics,
      errorRate: this.getErrorRate(),
      historyLength: this.predictionHistory.length,
      hasModel: !!this.behaviorModel,
      mlEnabled: !!this.getProperty("mlEnabled")
    };
  }
  /**
   * Get prediction history
   */
  getPredictionHistory() {
    return [...this.predictionHistory];
  }
  /**
   * Clear prediction history
   */
  clearHistory() {
    this.predictionHistory = [], this.performanceMetrics = {
      predictionCount: 0,
      avgPredictionTime: 0,
      errorCount: 0,
      lastPredictionTime: 0
    };
  }
  /**
   * Enable or disable fallback behavior
   */
  setFallbackEnabled(t) {
    this.fallbackEnabled = t;
  }
  /**
   * Check if agent is using ML predictions
   */
  isUsingML() {
    return !!(this.behaviorModel && this.getProperty("mlEnabled"));
  }
  /**
   * Check if agent is in fallback mode
   */
  isInFallbackMode() {
    return !!this.getProperty("fallbackMode");
  }
  /**
   * Override destroy to clean up ML resources
   */
  destroy() {
    this.behaviorModel && this.behaviorModel.dispose(), this.predictionHistory = [], super.destroy();
  }
}
class Et {
  constructor() {
    this.models = /* @__PURE__ */ new Map(), this.modelConfigs = /* @__PURE__ */ new Map(), this.loadingPromises = /* @__PURE__ */ new Map(), this.performanceMetrics = /* @__PURE__ */ new Map(), this.initializeTensorFlow();
  }
  /**
   * Get singleton instance
   */
  static getInstance() {
    return Et.instance || (Et.instance = new Et()), Et.instance;
  }
  /**
   * Initialize TensorFlow.js with optimal backend
   */
  async initializeTensorFlow() {
    try {
      await L.setBackend("webgl"), console.log("TensorFlow.js initialized with WebGL backend");
    } catch (t) {
      console.warn("WebGL backend not available, falling back to CPU:", t), await L.setBackend("cpu");
    }
    await L.ready(), console.log(`TensorFlow.js ready. Backend: ${L.getBackend()}`);
  }
  /**
   * Register a model in the registry
   * @param name Unique name for the model
   * @param modelPath Path to the model file
   * @param config Optional configuration
   */
  async registerModel(t, e, i) {
    if (this.loadingPromises.has(t))
      return this.loadingPromises.get(t);
    const n = {
      modelPath: e,
      ...i?.metadata && { metadata: i.metadata },
      preferences: {
        cachingEnabled: !0,
        validationEnabled: !0,
        optimizationLevel: "balanced",
        ...i?.preferences
      }
    }, o = this.loadModel(t, n);
    this.loadingPromises.set(t, o);
    try {
      await o;
    } finally {
      this.loadingPromises.delete(t);
    }
  }
  /**
   * Load a model from path
   */
  async loadModel(t, e) {
    try {
      console.log(`Loading model "${t}" from ${e.modelPath}`);
      const i = await L.loadLayersModel(e.modelPath);
      e.preferences?.validationEnabled && this.validateModel(i, t);
      const n = new Hd(i, t);
      this.models.set(t, n), this.modelConfigs.set(t, e), this.performanceMetrics.set(t, {
        avgPredictionTime: 0,
        memoryUsage: 0,
        predictionCount: 0,
        errorRate: 0,
        batchEfficiency: 1
      }), console.log(`Model "${t}" loaded successfully`);
    } catch (i) {
      throw console.error(`Failed to load model "${t}":`, i), i;
    }
  }
  /**
   * Get a registered model
   * @param name Model name
   * @returns Model instance or undefined
   */
  getModel(t) {
    return this.models.get(t);
  }
  /**
   * Check if a model is registered
   * @param name Model name
   * @returns True if model exists
   */
  hasModel(t) {
    return this.models.has(t);
  }
  /**
   * List all registered model names
   * @returns Array of model names
   */
  listModelNames() {
    return Array.from(this.models.keys());
  }
  /**
   * Get model configuration
   * @param name Model name
   * @returns Model configuration or undefined
   */
  getModelConfig(t) {
    return this.modelConfigs.get(t);
  }
  /**
   * Get model performance metrics
   * @param name Model name
   * @returns Performance metrics or undefined
   */
  getModelMetrics(t) {
    return this.performanceMetrics.get(t);
  }
  /**
   * Update performance metrics for a model
   */
  updateModelMetrics(t, e) {
    const i = this.performanceMetrics.get(t);
    i && this.performanceMetrics.set(t, { ...i, ...e });
  }
  /**
   * Remove a model from the registry
   * @param name Model name
   */
  removeModel(t) {
    const e = this.models.get(t);
    return e ? (e.dispose(), this.models.delete(t), this.modelConfigs.delete(t), this.performanceMetrics.delete(t), console.log(`Model "${t}" removed from registry`), !0) : !1;
  }
  /**
   * Clear all models
   */
  clearAll() {
    for (const [t, e] of this.models)
      console.log(`Disposing model: ${t}`), e.dispose();
    this.models.clear(), this.modelConfigs.clear(), this.performanceMetrics.clear(), this.loadingPromises.clear();
  }
  /**
   * Validate a loaded TensorFlow model
   */
  validateModel(t, e) {
    if (!t.layers || t.layers.length === 0)
      throw new Error(`Model "${e}" has no layers`);
    t.inputSpec || console.warn(`Model "${e}" has undefined input shape`), t.outputShape || console.warn(`Model "${e}" has undefined output shape`), console.log(`Model "${e}" validation passed`);
  }
  /**
   * Get memory usage information
   */
  getMemoryInfo() {
    return L.memory();
  }
  /**
   * Clean up unused tensors
   */
  cleanupMemory() {
    const t = L.memory();
    L.disposeVariables();
    const e = L.memory();
    console.log("Memory cleanup completed:", {
      before: t,
      after: e,
      freed: t.numBytes - e.numBytes
    });
  }
  /**
   * Get TensorFlow.js backend information
   */
  getBackendInfo() {
    return {
      backend: L.getBackend(),
      ready: !0
      // TensorFlow.js is initialized in constructor
    };
  }
}
class Hd {
  constructor(t, e) {
    this.model = t, this.name = e, this.inputFeatures = this.generateInputFeatureNames(), this.outputActions = this.generateOutputActionNames();
  }
  async predict(t) {
    const e = performance.now();
    try {
      const i = this.preprocessState(t), n = this.model.predict(i), o = this.postprocessPrediction(n);
      i.dispose(), n.dispose();
      const r = performance.now() - e;
      return this.updateMetrics(r, !0), o;
    } catch (i) {
      const n = performance.now() - e;
      throw this.updateMetrics(n, !1), i;
    }
  }
  async load(t) {
    throw new Error("Use ModelRegistry.registerModel() instead of direct load()");
  }
  getRequiredInputs() {
    return [...this.inputFeatures];
  }
  getOutputActions() {
    return [...this.outputActions];
  }
  dispose() {
    this.model.dispose();
  }
  /**
   * Preprocess agent state into model input tensor
   */
  preprocessState(t) {
    const e = [
      t.position?.x || 0,
      t.position?.y || 0,
      t.properties?.energy || 50,
      t.properties?.autonomy || 50,
      t.neighbors?.length || 0
    ];
    return L.tensor2d([e]);
  }
  /**
   * Postprocess model output into agent action
   */
  postprocessPrediction(t) {
    const e = t.dataSync();
    return {
      type: "MOVE",
      parameters: {
        dx: (e[0] - 0.5) * 20,
        dy: (e[1] - 0.5) * 20
      },
      confidence: Math.max(...Array.from(e))
    };
  }
  /**
   * Generate default input feature names
   */
  generateInputFeatureNames() {
    const t = this.model.inputSpec?.[0]?.shape || [], e = t[t.length - 1] || 5;
    return Array.from({ length: e }, (i, n) => `feature_${n}`);
  }
  /**
   * Generate default output action names
   */
  generateOutputActionNames() {
    const t = this.model.outputShape, e = t[t.length - 1] || 2;
    return Array.from({ length: e }, (i, n) => `action_${n}`);
  }
  /**
   * Update performance metrics
   */
  updateMetrics(t, e) {
    const i = Et.getInstance(), n = i.getModelMetrics(this.name);
    if (n) {
      const o = n.predictionCount + 1, r = (n.avgPredictionTime * n.predictionCount + t) / o, a = e ? n.errorRate * n.predictionCount / o : (n.errorRate * n.predictionCount + 1) / o;
      i.updateModelMetrics(this.name, {
        avgPredictionTime: r,
        predictionCount: o,
        errorRate: a
      });
    }
  }
}
class Mu {
  constructor() {
    this.collectedData = [], this.isCollecting = !1, this.scenarioMetadata = null, this.collectionStartTime = 0;
  }
  // private episodeCount = 0; // Reserved for future use
  /**
   * Start collecting training data from a simulation
   * @param simulation Simulation to collect from
   * @param scenarioType Type of scenario being collected
   * @param episodes Number of episodes to collect
   */
  startCollection(t, e, i = 100) {
    if (this.isCollecting) {
      console.warn("Data collection already in progress");
      return;
    }
    this.isCollecting = !0, this.collectedData = [], this.collectionStartTime = Date.now(), this.scenarioMetadata = {
      scenarioType: e,
      agentCount: 0,
      // Will be updated during collection
      episodeLength: 0,
      // Will be calculated
      collectionTimestamp: this.collectionStartTime
    }, console.log(`Started data collection for scenario: ${e}`), console.log(`Target episodes: ${i}`);
  }
  /**
   * Stop data collection
   */
  stopCollection() {
    if (!this.isCollecting) {
      console.warn("No data collection in progress");
      return;
    }
    this.isCollecting = !1, this.scenarioMetadata && (this.scenarioMetadata.episodeLength = Math.floor((Date.now() - this.collectionStartTime) / 1e3)), console.log("Data collection stopped"), console.log(`Collected ${this.collectedData.length} state-action pairs`);
  }
  /**
   * Record a single step of the simulation
   * @param simulation Current simulation state
   * @param stepNumber Current step number
   */
  recordStep(t, e) {
    if (!this.isCollecting)
      return;
    const i = t.getAgentManager().getAllAgents();
    this.scenarioMetadata && i.length > this.scenarioMetadata.agentCount && (this.scenarioMetadata.agentCount = i.length);
    for (const n of i)
      try {
        const o = this.extractStateActionPair(n, e);
        o && this.collectedData.push(o);
      } catch (o) {
        console.warn(`Failed to extract data for agent ${n.id}:`, o);
      }
  }
  /**
   * Extract state-action pair from an agent
   */
  extractStateActionPair(t, e) {
    try {
      const i = this.captureAgentState(t), n = this.inferAgentAction(t), o = this.calculateGenericReward(t, i);
      return {
        state: i,
        action: n,
        reward: o
        // nextState will be filled in subsequent calls
      };
    } catch (i) {
      return console.warn("Failed to extract state-action pair:", i), null;
    }
  }
  /**
   * Capture current agent state
   */
  captureAgentState(t) {
    const e = this.getAgentNeighbors(t), i = {
      bounds: { width: 1e3, height: 1e3 },
      // Default bounds
      currentStep: t.getProperty("step") || 0,
      localDensity: e.length,
      boundaryDistances: { north: 500, south: 500, east: 500, west: 500 }
    }, n = {}, o = t.getAllProperties();
    for (const [r, a] of Object.entries(o))
      typeof a == "number" && (n[r] = a);
    return {
      position: t.position,
      properties: n,
      environment: i,
      neighbors: e.slice(0, 10)
      // Limit to 10 neighbors
    };
  }
  /**
   * Infer agent action from property changes
   */
  inferAgentAction(t) {
    const e = this.estimateMovement(t), i = this.estimateInteraction(t);
    return i.occurred ? {
      type: "INTERACT",
      parameters: {
        targetType: i.type,
        intensity: i.intensity
      },
      confidence: 0.7
    } : e.occurred ? {
      type: "MOVE",
      parameters: {
        dx: e.dx,
        dy: e.dy
      },
      confidence: 0.8
    } : {
      type: "CHANGE_PROPERTY",
      parameters: {
        property: "energy",
        delta: (Math.random() - 0.5) * 2
        // Random small change
      },
      confidence: 0.3
    };
  }
  /**
   * Estimate movement from agent state
   */
  estimateMovement(t) {
    const e = t.getProperty("velocity") || 0, i = t.getProperty("direction") || 0;
    return e > 0 ? {
      occurred: !0,
      dx: Math.cos(i) * e,
      dy: Math.sin(i) * e
    } : { occurred: !1, dx: 0, dy: 0 };
  }
  /**
   * Estimate interaction from agent state
   */
  estimateInteraction(t) {
    const e = t.getProperty("socialEnergy") || 50;
    return this.getAgentNeighbors(t).length > 0 && e > 70 ? {
      occurred: !0,
      type: "social",
      intensity: e / 100
    } : { occurred: !1, type: "", intensity: 0 };
  }
  /**
   * Calculate generic reward signal
   */
  calculateGenericReward(t, e) {
    let i = 0;
    const n = t.getProperty("health") || 50;
    i += (n - 50) / 50;
    const o = e.neighbors.length;
    i += Math.min(o / 5, 1), (t.getProperty("energy") || 50) > 30 && (i += 0.1);
    const a = e.environment.bounds || { width: 1e3, height: 1e3 };
    return Math.min(
      e.position.x,
      e.position.y,
      a.width - e.position.x,
      a.height - e.position.y
    ) > 50 && (i += 0.05), Math.max(-1, Math.min(1, i));
  }
  /**
   * Get neighboring agents
   */
  getAgentNeighbors(t) {
    return [];
  }
  /**
   * Export collected data as training dataset
   */
  exportData() {
    if (!this.scenarioMetadata)
      throw new Error("No data collection metadata available");
    return {
      stateActionPairs: [...this.collectedData],
      metadata: { ...this.scenarioMetadata }
    };
  }
  /**
   * Export data in specific format
   * @param format Export format
   * @returns Formatted data string
   */
  exportForTraining(t) {
    const e = this.exportData();
    switch (t) {
      case "csv":
        return this.exportToCSV(e);
      case "tensorflow":
        return this.exportToTensorFlow(e);
      case "pytorch":
        return this.exportToPyTorch(e);
      default:
        throw new Error(`Unsupported export format: ${t}`);
    }
  }
  /**
   * Export to CSV format
   */
  exportToCSV(t) {
    const i = [[
      "pos_x",
      "pos_y",
      "energy",
      "health",
      "autonomy",
      "neighbors_count",
      "action_type",
      "action_dx",
      "action_dy",
      "reward"
    ].join(",")];
    for (const n of t.stateActionPairs) {
      const o = [
        n.state.position.x,
        n.state.position.y,
        n.state.properties.energy || 0,
        n.state.properties.health || 0,
        n.state.properties.autonomy || 0,
        n.state.neighbors.length,
        n.action.type,
        n.action.parameters.dx || 0,
        n.action.parameters.dy || 0,
        n.reward || 0
      ];
      i.push(o.join(","));
    }
    return i.join(`
`);
  }
  /**
   * Export to TensorFlow format (JSON)
   */
  exportToTensorFlow(t) {
    const e = [], i = [];
    for (const n of t.stateActionPairs) {
      const o = [
        n.state.position.x / 1e3,
        // Normalize
        n.state.position.y / 1e3,
        (n.state.properties.energy || 0) / 100,
        (n.state.properties.health || 0) / 100,
        (n.state.properties.autonomy || 0) / 100,
        Math.min(n.state.neighbors.length / 10, 1)
        // Normalize neighbor count
      ], r = [
        n.action.parameters.dx || 0,
        n.action.parameters.dy || 0,
        n.reward || 0
      ];
      e.push(o), i.push(r);
    }
    return JSON.stringify({
      features: e,
      labels: i,
      metadata: t.metadata
    }, null, 2);
  }
  /**
   * Export to PyTorch format (JSON)
   */
  exportToPyTorch(t) {
    const e = JSON.parse(this.exportToTensorFlow(t));
    return JSON.stringify({
      inputs: e.features,
      targets: e.labels,
      metadata: e.metadata
    }, null, 2);
  }
  /**
   * Get collection statistics
   */
  getCollectionStats() {
    const t = this.isCollecting ? (Date.now() - this.collectionStartTime) / 1e3 : this.scenarioMetadata?.episodeLength || 0;
    return {
      isCollecting: this.isCollecting,
      dataPointsCollected: this.collectedData.length,
      collectionDuration: t,
      averageDataPointsPerSecond: t > 0 ? this.collectedData.length / t : 0,
      metadata: this.scenarioMetadata
    };
  }
  /**
   * Clear collected data
   */
  clearData() {
    this.collectedData = [], this.scenarioMetadata = null, this.isCollecting = !1, console.log("Training data cleared");
  }
  /**
   * Save data to file (browser download)
   */
  saveToFile(t, e = "csv") {
    try {
      const i = this.exportForTraining(e), n = new Blob([i], { type: "text/plain" }), o = URL.createObjectURL(n), r = document.createElement("a");
      r.href = o, r.download = t, document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(o), console.log(`Training data saved to ${t}`);
    } catch (i) {
      console.error("Failed to save training data:", i);
    }
  }
}
class Ae {
  constructor() {
    this.inferenceQueue = [], this.processingBatch = !1, this.batchSize = 32, this.maxQueueSize = 1e3, this.batchTimeout = 16, this.metrics = {
      avgPredictionTime: 0,
      memoryUsage: 0,
      predictionCount: 0,
      errorRate: 0,
      batchEfficiency: 1
    }, this.pendingPromises = /* @__PURE__ */ new Map();
  }
  /**
   * Get singleton instance
   */
  static getInstance() {
    return Ae.instance || (Ae.instance = new Ae()), Ae.instance;
  }
  /**
   * Queue a prediction request for batch processing
   * @param agent Agent requesting prediction
   * @param modelName Model to use for prediction
   * @param priority Request priority
   * @returns Promise resolving to predicted action
   */
  async queuePrediction(t, e, i = "normal") {
    return new Promise((n, o) => {
      if (this.inferenceQueue.length >= this.maxQueueSize) {
        o(new Error("Inference queue is full"));
        return;
      }
      const r = {
        agentId: t.id,
        state: this.getAgentState(t),
        modelName: e,
        timestamp: Date.now(),
        priority: i
      };
      this.pendingPromises.set(t.id, { resolve: n, reject: o }), this.addToQueue(r), this.scheduleBatchProcessing();
    });
  }
  /**
   * Process a single prediction immediately (bypassing queue)
   * @param agent Agent requesting prediction
   * @param modelName Model to use
   * @returns Predicted action
   */
  async processImmediatePrediction(t, e) {
    const i = performance.now();
    try {
      const n = Et.getInstance().getModel(e);
      if (!n)
        throw new Error(`Model "${e}" not found`);
      const o = this.getAgentState(t), r = await n.predict(o), a = performance.now() - i;
      return this.updateMetrics(a, !0), r;
    } catch (n) {
      const o = performance.now() - i;
      throw this.updateMetrics(o, !1), n;
    }
  }
  /**
   * Add request to queue with priority ordering
   */
  addToQueue(t) {
    const e = { high: 3, normal: 2, low: 1 }, i = e[t.priority];
    let n = this.inferenceQueue.length;
    for (let o = 0; o < this.inferenceQueue.length; o++) {
      const r = e[this.inferenceQueue[o].priority];
      if (i > r) {
        n = o;
        break;
      }
    }
    this.inferenceQueue.splice(n, 0, t);
  }
  /**
   * Schedule batch processing with timeout
   */
  scheduleBatchProcessing() {
    if (!this.processingBatch) {
      if (this.timeoutId && clearTimeout(this.timeoutId), this.inferenceQueue.length >= this.batchSize) {
        this.processBatch();
        return;
      }
      this.timeoutId = setTimeout(() => {
        this.inferenceQueue.length > 0 && this.processBatch();
      }, this.batchTimeout);
    }
  }
  /**
   * Process a batch of inference requests
   */
  async processBatch() {
    if (this.processingBatch || this.inferenceQueue.length === 0)
      return;
    this.processingBatch = !0;
    const t = performance.now();
    try {
      const e = Math.min(this.batchSize, this.inferenceQueue.length), i = this.inferenceQueue.splice(0, e), n = this.groupByModel(i), o = /* @__PURE__ */ new Map();
      for (const [l, h] of n)
        try {
          const d = await this.processBatchForModel(l, h);
          h.forEach((u, f) => {
            o.set(u.agentId, d[f]);
          });
        } catch (d) {
          console.error(`Batch processing failed for model ${l}:`, d), h.forEach((u) => {
            const f = this.pendingPromises.get(u.agentId);
            f && (f.reject(d), this.pendingPromises.delete(u.agentId));
          });
        }
      for (const [l, h] of o) {
        const d = this.pendingPromises.get(l);
        d && (d.resolve(h), this.pendingPromises.delete(l));
      }
      const a = (performance.now() - t) / i.length;
      this.updateMetrics(a, !0);
      const c = e / this.batchSize;
      this.metrics.batchEfficiency = this.metrics.batchEfficiency * 0.9 + c * 0.1;
    } catch (e) {
      console.error("Batch processing error:", e);
      for (const [i] of this.pendingPromises) {
        const n = this.pendingPromises.get(i);
        n && (n.reject(e), this.pendingPromises.delete(i));
      }
    } finally {
      this.processingBatch = !1, this.inferenceQueue.length > 0 && this.scheduleBatchProcessing();
    }
  }
  /**
   * Group requests by model name for batch processing
   */
  groupByModel(t) {
    const e = /* @__PURE__ */ new Map();
    for (const i of t)
      e.has(i.modelName) || e.set(i.modelName, []), e.get(i.modelName).push(i);
    return e;
  }
  /**
   * Process a batch of requests for a specific model
   */
  async processBatchForModel(t, e) {
    const i = Et.getInstance().getModel(t);
    if (!i)
      throw new Error(`Model "${t}" not found`);
    const n = [];
    for (const o of e)
      try {
        const r = await i.predict(o.state);
        n.push(r);
      } catch (r) {
        console.error(`Prediction failed for agent ${o.agentId}:`, r), n.push({
          type: "MOVE",
          parameters: { dx: 0, dy: 0 },
          confidence: 0
        });
      }
    return n;
  }
  /**
   * Get agent state for prediction
   */
  getAgentState(t) {
    return {
      position: t.position,
      properties: t.getAllProperties(),
      environment: {
        currentStep: t.getProperty("step") || 0,
        bounds: { width: 1e3, height: 1e3 },
        localDensity: 0
      },
      neighbors: []
    };
  }
  /**
   * Update performance metrics
   */
  updateMetrics(t, e) {
    this.metrics.predictionCount++;
    const i = this.metrics.predictionCount;
    if (this.metrics.avgPredictionTime = (this.metrics.avgPredictionTime * (i - 1) + t) / i, e)
      this.metrics.errorRate = this.metrics.errorRate * (i - 1) / i;
    else {
      const o = this.metrics.errorRate * (i - 1) + 1;
      this.metrics.errorRate = o / i;
    }
    const n = L.memory();
    this.metrics.memoryUsage = n.numBytes / (1024 * 1024);
  }
  /**
   * Get current performance metrics
   */
  getPerformanceMetrics() {
    return { ...this.metrics };
  }
  /**
   * Get queue status
   */
  getQueueStatus() {
    return {
      queueLength: this.inferenceQueue.length,
      processing: this.processingBatch,
      batchSize: this.batchSize,
      pendingPromises: this.pendingPromises.size
    };
  }
  /**
   * Configure batch processing parameters
   */
  configure(t) {
    t.batchSize && (this.batchSize = Math.max(1, Math.min(128, t.batchSize))), t.maxQueueSize && (this.maxQueueSize = Math.max(10, t.maxQueueSize)), t.batchTimeout && (this.batchTimeout = Math.max(1, Math.min(100, t.batchTimeout)));
  }
  /**
   * Clear the inference queue
   */
  clearQueue() {
    for (const [, t] of this.pendingPromises)
      t.reject(new Error("Queue cleared"));
    this.inferenceQueue = [], this.pendingPromises.clear(), this.timeoutId && (clearTimeout(this.timeoutId), this.timeoutId = void 0);
  }
  /**
   * Get memory usage information
   */
  getMemoryInfo() {
    return {
      framework: {
        queueSize: this.inferenceQueue.length,
        pendingPromises: this.pendingPromises.size,
        processingBatch: this.processingBatch
      },
      tensorflow: L.memory()
    };
  }
  /**
   * Cleanup resources
   */
  dispose() {
    this.clearQueue(), this.processingBatch = !1, this.metrics = {
      avgPredictionTime: 0,
      memoryUsage: 0,
      predictionCount: 0,
      errorRate: 0,
      batchEfficiency: 1
    };
  }
}
class $d {
  constructor(t) {
    this.row = t;
  }
  async predict(t) {
    let e = null;
    try {
      e = await this.row.model.choose(t);
    } catch {
      e = null;
    }
    return (e !== null && Number.isInteger(e) && e >= 0 && e < this.row.actions.length && (this.row.allowed?.(t, e) ?? !0) ? this.row.actions[e] : void 0) ?? this.row.none;
  }
  async load() {
  }
  getRequiredInputs() {
    return [];
  }
  getOutputActions() {
    return this.row.actions.map((t) => t.type);
  }
  /** The table owns the model, which several agents share, so an agent letting go of its row does not dispose it. */
  dispose() {
  }
}
class br {
  constructor(t) {
    this.rows = t;
  }
  /** Gives each agent its row's NSMnum and "don't know" action. Returns the agents no row covers, for the caller to see. */
  async assign(t) {
    const e = [];
    for (const i of t) {
      const n = this.rows.find(
        (o) => o.agentType !== void 0 && i instanceof o.agentType || o.kind !== void 0 && i.getProperty("kind") === o.kind
      );
      if (!n) {
        e.push(i);
        continue;
      }
      await i.loadBehaviorModel(new $d(n)), i.setFallbackAction(n.none);
    }
    return e;
  }
  dispose() {
    for (const t of this.rows)
      t.model.dispose();
  }
}
class bn {
  constructor(t, e, i = 0) {
    this.model = t, this.encode = e, this.threshold = i;
  }
  /** A small model for `inputs` numbers and `actions` actions (plus none). */
  static create(t, e) {
    const i = L.sequential({
      layers: [
        L.layers.dense({ inputShape: [t], units: 16, activation: "relu" }),
        L.layers.dense({ units: e + 1, activation: "softmax" })
      ]
    });
    return i.compile({ optimizer: "adam", loss: "categoricalCrossentropy", metrics: ["accuracy"] }), i;
  }
  async choose(t) {
    const e = L.tidy(() => this.model.predict(L.tensor2d([this.encode(t)]))), i = Array.from(await e.data());
    e.dispose();
    const n = Math.max(...i), o = i.indexOf(n);
    return o === i.length - 1 || n < this.threshold ? null : o;
  }
  /** Trains only on keyed rows; a row keyed none teaches the last output. */
  async train(t, e, i = 50) {
    const n = L.tensor2d(t.map((a) => a.features)), o = L.oneHot(L.tensor1d(t.map((a) => a.place === null ? e : a.place), "int32"), e + 1), r = await this.model.fit(n, o, { epochs: i, shuffle: !0, verbose: 0 });
    return n.dispose(), o.dispose(), r;
  }
  dispose() {
    this.model.dispose();
  }
}
const jd = /* @__PURE__ */ new Set(["mlEnabled", "predictionConfidence", "fallbackMode", "errorRate"]);
function Su(s, t) {
  return s.map(({ id: e, state: i }) => ({
    id: e,
    actions: t.length,
    text: [
      `position ${i.position.x.toFixed(1)}, ${i.position.y.toFixed(1)}`,
      ...Object.entries(i.properties).filter(([n]) => !jd.has(n)).map(([n, o]) => `${n} ${o}`),
      `neighbours ${i.neighbors.length}`,
      "",
      ...t.map((n, o) => `${o + 1} ${n}`),
      "0 none"
    ].join(`
`)
  }));
}
function _u(s, t) {
  const e = /* @__PURE__ */ new Map(), i = [];
  for (const n of s.split(`
`)) {
    if (!n.trim())
      continue;
    const { item: o, key: r } = JSON.parse(n), a = r === "none" ? 0 : Number(r);
    Number.isInteger(a) && a >= 0 && a <= t ? e.set(o.id, a === 0 ? null : a - 1) : i.push(o.id);
  }
  return { keys: e, unread: i };
}
function Cu(s, t, e) {
  return s.filter((i) => t.has(i.id)).map((i) => ({ id: i.id, features: e(i.state), place: t.get(i.id) }));
}
const lo = ["MOVE", "INTERACT", "CHANGE_PROPERTY", "CUSTOM"];
async function Au(s, t = (e) => L.loadLayersModel(e)) {
  const e = (n, o) => {
    if (!n || !lo.includes(n.type) || typeof n.parameters != "object" || n.parameters === null)
      throw new Error(`${o}: an action needs a type (${lo.join(", ")}) and parameters`);
  };
  if (!Array.isArray(s) || s.length === 0)
    throw new Error("nsmnum: no rows");
  if (s.forEach((n, o) => {
    const r = `nsmnum row ${o + 1}${n && typeof n.kind == "string" ? ` (${n.kind})` : ""}`;
    if (typeof n.kind != "string" || n.kind === "")
      throw new Error(`${r}: kind must be a name`);
    if (typeof n.model != "string" || n.model === "")
      throw new Error(`${r}: model must be a file`);
    if (!Array.isArray(n.reads) || n.reads.length === 0 || !n.reads.every((a) => typeof a == "string" && a !== ""))
      throw new Error(`${r}: reads must list the properties the model reads`);
    if (!Array.isArray(n.actions) || n.actions.length === 0)
      throw new Error(`${r}: actions must list at least one action`);
    if (n.actions.forEach((a) => e(a, r)), e(n.none, `${r}, none`), n.threshold !== void 0 && !(typeof n.threshold == "number" && n.threshold >= 0 && n.threshold <= 1))
      throw new Error(`${r}: threshold must be a number from 0 to 1`);
  }), new Set(s.map((n) => n.kind)).size !== s.length)
    throw new Error("nsmnum: two rows name the same kind");
  const i = [];
  for (const n of s) {
    const o = await t(n.model), r = o.inputs[0]?.shape[1], a = o.outputs[0]?.shape[1];
    if (r !== n.reads.length || a !== n.actions.length + 1)
      throw o.dispose(), new Error(
        `nsmnum row ${n.kind}: ${n.model} reads ${r} numbers and gives ${a} outputs; the row needs ${n.reads.length} and ${n.actions.length + 1}`
      );
    const c = (l) => n.reads.map((h) => {
      const d = l.properties[h];
      if (typeof d != "number")
        throw new Error(`${n.kind}: no number for ${h}`);
      return d;
    });
    i.push({ kind: n.kind, model: new bn(o, c, n.threshold ?? 0), actions: n.actions, none: n.none });
  }
  return new br(i);
}
class Pu {
  constructor() {
    this.isLoaded = !1, this.separationWeight = 1, this.alignmentWeight = 1, this.cohesionWeight = 1, this.maxSpeed = 10, this.inputFeatures = [
      "position_x",
      "position_y",
      "neighbor_count",
      "avg_neighbor_distance",
      "separation_force_x",
      "separation_force_y",
      "alignment_force_x",
      "alignment_force_y",
      "cohesion_force_x",
      "cohesion_force_y",
      "boundary_distance_min"
    ], this.outputActions = [
      "velocity_x",
      "velocity_y",
      "speed_magnitude"
    ];
  }
  async predict(t) {
    return this.model && this.isLoaded ? this.predictWithML(t) : this.predictWithRules(t);
  }
  /**
   * ML-based prediction
   */
  async predictWithML(t) {
    try {
      const e = this.encodeFlockingState(t), i = this.model.predict(e), n = this.decodeFlockingAction(i);
      return e.dispose(), i.dispose(), n;
    } catch (e) {
      return console.warn("ML prediction failed, falling back to rules:", e), this.predictWithRules(t);
    }
  }
  /**
   * Rule-based flocking prediction (fallback and training data generation)
   */
  predictWithRules(t) {
    const e = t.neighbors, i = this.calculateSeparation(t.position, e), n = this.calculateAlignment(e), o = this.calculateCohesion(t.position, e), r = i.x * this.separationWeight + n.x * this.alignmentWeight + o.x * this.cohesionWeight, a = i.y * this.separationWeight + n.y * this.alignmentWeight + o.y * this.cohesionWeight, c = this.calculateBoundaryAvoidance(t), l = r + c.x, h = a + c.y, d = Math.sqrt(l ** 2 + h ** 2), u = Math.min(d, this.maxSpeed), f = d > 0 ? l / d * u : 0, g = d > 0 ? h / d * u : 0;
    return {
      type: "MOVE",
      parameters: { dx: f, dy: g },
      confidence: 0.8
    };
  }
  /**
   * Calculate separation force (avoid crowding neighbors)
   */
  calculateSeparation(t, e) {
    if (e.length === 0)
      return { x: 0, y: 0 };
    let i = 0, n = 0, o = 0;
    const r = 30;
    for (const a of e) {
      const c = Math.sqrt(
        (t.x - a.position.x) ** 2 + (t.y - a.position.y) ** 2
      );
      if (c > 0 && c < r) {
        const l = t.x - a.position.x, h = t.y - a.position.y, d = l / c, u = h / c, f = (r - c) / r;
        i += d * f, n += u * f, o++;
      }
    }
    return o > 0 && (i /= o, n /= o), { x: i, y: n };
  }
  /**
   * Calculate alignment force (steer towards average heading of neighbors)
   */
  calculateAlignment(t) {
    if (t.length === 0)
      return { x: 0, y: 0 };
    let e = 0, i = 0;
    for (const o of t) {
      const r = o.getProperty?.("velocityX") || 0, a = o.getProperty?.("velocityY") || 0;
      e += r, i += a;
    }
    e /= t.length, i /= t.length;
    const n = Math.sqrt(e ** 2 + i ** 2);
    return n > 0 && (e /= n, i /= n), { x: e, y: i };
  }
  /**
   * Calculate cohesion force (steer towards center of neighbors)
   */
  calculateCohesion(t, e) {
    if (e.length === 0)
      return { x: 0, y: 0 };
    let i = 0, n = 0;
    for (const c of e)
      i += c.position.x, n += c.position.y;
    i /= e.length, n /= e.length;
    const o = i - t.x, r = n - t.y, a = Math.sqrt(o ** 2 + r ** 2);
    return a > 0 ? {
      x: o / a,
      y: r / a
    } : { x: 0, y: 0 };
  }
  /**
   * Calculate boundary avoidance force
   */
  calculateBoundaryAvoidance(t) {
    const e = t.environment.bounds || { width: 1e3, height: 1e3 }, i = t.position, n = 50;
    let o = 0, r = 0;
    return i.x < n && (o += (n - i.x) / n), i.x > e.width - n && (o -= (i.x - (e.width - n)) / n), i.y < n && (r += (n - i.y) / n), i.y > e.height - n && (r -= (i.y - (e.height - n)) / n), { x: o, y: r };
  }
  /**
   * Encode agent state for ML model input
   */
  encodeFlockingState(t) {
    const e = t.neighbors, i = t.position, n = e.length > 0 ? e.reduce((h, d) => h + Math.sqrt(
      (i.x - d.position.x) ** 2 + (i.y - d.position.y) ** 2
    ), 0) / e.length : 0, o = this.calculateSeparation(i, e), r = this.calculateAlignment(e), a = this.calculateCohesion(i, e), c = Math.min(
      i.x,
      i.y,
      (t.environment.bounds?.width || 1e3) - i.x,
      (t.environment.bounds?.height || 1e3) - i.y
    ), l = [
      i.x / 1e3,
      // Normalized position
      i.y / 1e3,
      Math.min(e.length / 10, 1),
      // Normalized neighbor count
      n / 100,
      // Normalized average distance
      o.x,
      // Separation force
      o.y,
      r.x,
      // Alignment force
      r.y,
      a.x,
      // Cohesion force
      a.y,
      c / 100
      // Normalized boundary distance
    ];
    return L.tensor2d([l]);
  }
  /**
   * Decode ML output to agent action
   */
  decodeFlockingAction(t) {
    const e = t.dataSync();
    if (e.length >= 2) {
      const i = e[0] * this.maxSpeed, n = e[1] * this.maxSpeed, o = e.length > 2 ? e[2] : Math.sqrt(i ** 2 + n ** 2);
      return {
        type: "MOVE",
        parameters: { dx: i, dy: n, speed: o },
        confidence: Math.min(...Array.from(e).map((r) => Math.abs(r)))
      };
    }
    return {
      type: "MOVE",
      parameters: { dx: 0, dy: 0 },
      confidence: 0
    };
  }
  async load(t) {
    try {
      this.model = await L.loadLayersModel(t), this.isLoaded = !0, console.log("FlockingMLModel loaded successfully");
    } catch (e) {
      console.warn("Failed to load FlockingMLModel, using rule-based fallback:", e), this.isLoaded = !1;
    }
  }
  getRequiredInputs() {
    return [...this.inputFeatures];
  }
  getOutputActions() {
    return [...this.outputActions];
  }
  dispose() {
    this.model && (this.model.dispose(), this.model = void 0), this.isLoaded = !1;
  }
  /**
   * Configure flocking behavior parameters
   */
  configure(t) {
    t.separationWeight !== void 0 && (this.separationWeight = Math.max(0, t.separationWeight)), t.alignmentWeight !== void 0 && (this.alignmentWeight = Math.max(0, t.alignmentWeight)), t.cohesionWeight !== void 0 && (this.cohesionWeight = Math.max(0, t.cohesionWeight)), t.maxSpeed !== void 0 && (this.maxSpeed = Math.max(1, t.maxSpeed));
  }
  /**
   * Generate training data for this model
   */
  generateTrainingData(t, e = 100) {
    const i = [];
    for (const n of t)
      for (let o = 0; o < e; o++) {
        const r = this.generateMockState(n), a = this.predictWithRules(r), c = this.encodeFlockingState(r).dataSync(), l = [
          a.parameters.dx / this.maxSpeed,
          a.parameters.dy / this.maxSpeed,
          Math.sqrt(a.parameters.dx ** 2 + a.parameters.dy ** 2) / this.maxSpeed
        ];
        i.push({
          input: Array.from(c),
          output: l
        });
      }
    return i;
  }
  /**
   * Generate mock agent state for training data
   */
  generateMockState(t) {
    const e = {
      x: Math.random() * t.bounds.width,
      y: Math.random() * t.bounds.height
    }, i = Math.floor(Math.random() * Math.min(10, t.agentCount - 1)), n = Array.from({ length: i }, () => ({
      id: Math.random().toString(),
      position: {
        x: e.x + (Math.random() - 0.5) * 200,
        y: e.y + (Math.random() - 0.5) * 200
      },
      getProperty: (o) => Math.random() * 10 - 5
      // Mock velocity
    }));
    return {
      position: e,
      properties: {
        velocityX: Math.random() * 10 - 5,
        velocityY: Math.random() * 10 - 5,
        energy: 50 + Math.random() * 50
      },
      environment: {
        bounds: t.bounds,
        currentStep: Math.floor(Math.random() * 1e3),
        localDensity: i
      },
      neighbors: n
    };
  }
}
class Tu {
  constructor() {
    this.isLoaded = !1, this.riskTolerance = 0.5, this.greedFactor = 0.3, this.socialInfluence = 0.2, this.inputFeatures = [
      "resource_level",
      "market_price",
      "price_trend",
      "neighbor_avg_resources",
      "neighbor_activity_level",
      "time_since_last_trade",
      "trade_success_rate",
      "local_market_conditions",
      "personal_wealth_rank"
    ], this.outputActions = [
      "buy_probability",
      "sell_probability",
      "hold_probability",
      "trade_amount",
      "risk_level"
    ];
  }
  async predict(t) {
    return this.model && this.isLoaded ? this.predictWithML(t) : this.predictWithRules(t);
  }
  /**
   * ML-based prediction
   */
  async predictWithML(t) {
    try {
      const e = this.encodeEconomicState(t), i = this.model.predict(e), n = this.decodeEconomicAction(i, t);
      return e.dispose(), i.dispose(), n;
    } catch (e) {
      return console.warn("ML prediction failed, falling back to rules:", e), this.predictWithRules(t);
    }
  }
  /**
   * Rule-based economic prediction (fallback and training data generation)
   */
  predictWithRules(t) {
    const e = t.properties.resources || 50, i = t.properties.wealth || 100, n = this.getMarketPrice(t), o = this.getPriceHistory(t), r = this.calculatePriceTrend(o), a = this.calculateVolatility(o), c = this.analyzeNeighborBehavior(t), l = this.makeEconomicDecision({
      resources: e,
      wealth: i,
      marketPrice: n,
      priceTrend: r,
      volatility: a,
      neighborBehavior: c
    });
    return this.createEconomicAction(l, t);
  }
  /**
   * Make economic decision based on current conditions
   */
  makeEconomicDecision(t) {
    let e = 0, i = 0;
    t.priceTrend > 0.1 ? e += 0.3 : t.priceTrend < -0.1 && (i += 0.3), t.volatility > 0.2 && (e *= 1 - this.riskTolerance, i *= 1 - this.riskTolerance);
    const n = t.resources / 100;
    n < 0.3 ? i += 0.4 : n > 0.7 && (e += 0.2);
    const o = Math.min(t.wealth / 1e3, 1);
    e *= o;
    const r = t.neighborBehavior.buying * this.socialInfluence - t.neighborBehavior.selling * this.socialInfluence;
    e += r, i -= r, t.priceTrend > 0.2 ? e += this.greedFactor : t.priceTrend < -0.2 && (i += this.greedFactor);
    const a = 0.3;
    let c, l;
    e > i && e > a ? (c = "buy", l = Math.min(e, 1)) : i > e && i > a ? (c = "sell", l = Math.min(i, 1)) : (c = "hold", l = 0.5);
    const h = Math.max(1, t.resources * 0.1), d = l * (1 + this.riskTolerance), u = Math.floor(h * d);
    return { action: c, amount: u, confidence: l };
  }
  /**
   * Create agent action from economic decision
   */
  createEconomicAction(t, e) {
    const i = this.getMarketPrice(e);
    switch (t.action) {
      case "buy":
        return {
          type: "CUSTOM",
          parameters: {
            economicAction: "buy",
            amount: t.amount,
            price: i,
            resourceChange: t.amount,
            wealthChange: -t.amount * i
          },
          confidence: t.confidence
        };
      case "sell":
        return {
          type: "CUSTOM",
          parameters: {
            economicAction: "sell",
            amount: t.amount,
            price: i,
            resourceChange: -t.amount,
            wealthChange: t.amount * i
          },
          confidence: t.confidence
        };
      case "hold":
      default:
        return {
          type: "CHANGE_PROPERTY",
          parameters: {
            property: "patience",
            delta: 1
          },
          confidence: t.confidence
        };
    }
  }
  /**
   * Get current market price from environment or agent properties
   */
  getMarketPrice(t) {
    return t.environment.globalProperties?.marketPrice || t.properties.marketPrice || 50 + Math.sin(Date.now() / 1e4) * 10;
  }
  /**
   * Get price history for trend analysis
   */
  getPriceHistory(t) {
    const e = this.getMarketPrice(t), i = [];
    for (let n = 10; n >= 0; n--) {
      const o = Math.sin((Date.now() - n * 1e3) / 1e4) * 10, r = (Math.random() - 0.5) * 5;
      i.push(e + o + r);
    }
    return i;
  }
  /**
   * Calculate price trend (positive = rising, negative = falling)
   */
  calculatePriceTrend(t) {
    if (t.length < 2)
      return 0;
    const e = t.slice(-3), i = t.slice(0, -3), n = e.reduce((r, a) => r + a, 0) / e.length, o = i.length > 0 ? i.reduce((r, a) => r + a, 0) / i.length : n;
    return (n - o) / o;
  }
  /**
   * Calculate price volatility
   */
  calculateVolatility(t) {
    if (t.length < 2)
      return 0;
    const e = t.reduce((n, o) => n + o, 0) / t.length, i = t.reduce((n, o) => n + (o - e) ** 2, 0) / t.length;
    return Math.sqrt(i) / e;
  }
  /**
   * Analyze neighbor economic behavior
   */
  analyzeNeighborBehavior(t) {
    const e = t.neighbors;
    if (e.length === 0)
      return { buying: 0.33, selling: 0.33, holding: 0.34 };
    let i = 0, n = 0, o = 0;
    for (const a of e) {
      const c = a.getProperty?.("recentEconomicActivity") || "hold", l = a.getProperty?.("tradingMomentum") || 0;
      c === "buy" || l > 0.2 ? i++ : c === "sell" || l < -0.2 ? n++ : o++;
    }
    const r = e.length;
    return {
      buying: i / r,
      selling: n / r,
      holding: o / r
    };
  }
  /**
   * Encode agent state for ML model input
   */
  encodeEconomicState(t) {
    const e = (t.properties.resources || 50) / 100, i = this.getMarketPrice(t) / 100, n = this.getPriceHistory(t), o = this.calculatePriceTrend(n), r = this.calculateVolatility(n), a = this.analyzeNeighborBehavior(t), c = t.neighbors.length > 0 ? t.neighbors.reduce((g, p) => g + (p.getProperty?.("resources") || 50), 0) / t.neighbors.length / 100 : 0.5, l = Math.min((t.properties.timeSinceLastTrade || 0) / 100, 1), h = t.properties.tradeSuccessRate || 0.5, d = a.buying + a.selling, u = this.calculateWealthRank(t), f = [
      e,
      // Resource level [0-1]
      i,
      // Market price [normalized]
      o,
      // Price trend [-1 to 1]
      c,
      // Neighbor resources [0-1]
      d,
      // Local activity [0-2]
      l,
      // Time since trade [0-1]
      h,
      // Success rate [0-1]
      r,
      // Market volatility [0+]
      u
      // Wealth rank [0-1]
    ];
    return L.tensor2d([f]);
  }
  /**
   * Calculate relative wealth rank among neighbors
   */
  calculateWealthRank(t) {
    const e = t.properties.wealth || 100, i = t.neighbors;
    if (i.length === 0)
      return 0.5;
    let n = 0;
    for (const o of i) {
      const r = o.getProperty?.("wealth") || 100;
      e > r && n++;
    }
    return n / i.length;
  }
  /**
   * Decode ML output to economic action
   */
  decodeEconomicAction(t, e) {
    const i = t.dataSync();
    if (i.length >= 5) {
      const n = i[0], o = i[1], r = i[2], a = Math.max(1, Math.floor(i[3] * 50));
      let c, l;
      n > o && n > r ? (c = "buy", l = n) : o > r ? (c = "sell", l = o) : (c = "hold", l = r);
      const h = { action: c, amount: a, confidence: l };
      return this.createEconomicAction(h, e);
    }
    return this.predictWithRules(e);
  }
  async load(t) {
    try {
      this.model = await L.loadLayersModel(t), this.isLoaded = !0, console.log("EconomicMLModel loaded successfully");
    } catch (e) {
      console.warn("Failed to load EconomicMLModel, using rule-based fallback:", e), this.isLoaded = !1;
    }
  }
  getRequiredInputs() {
    return [...this.inputFeatures];
  }
  getOutputActions() {
    return [...this.outputActions];
  }
  dispose() {
    this.model && (this.model.dispose(), this.model = void 0), this.isLoaded = !1;
  }
  /**
   * Configure economic behavior parameters
   */
  configure(t) {
    t.riskTolerance !== void 0 && (this.riskTolerance = Math.max(0, Math.min(1, t.riskTolerance))), t.greedFactor !== void 0 && (this.greedFactor = Math.max(0, Math.min(1, t.greedFactor))), t.socialInfluence !== void 0 && (this.socialInfluence = Math.max(0, Math.min(1, t.socialInfluence)));
  }
  /**
   * Generate training data for economic model
   */
  generateTrainingData(t, e = 200) {
    const i = [];
    for (const n of t)
      for (let o = 0; o < e; o++) {
        const r = this.generateMockEconomicState(n, o), a = this.predictWithRules(r), c = this.encodeEconomicState(r).dataSync();
        let l;
        a.parameters.economicAction === "buy" ? l = [0.8, 0.1, 0.1, a.parameters.amount / 50, 0.6] : a.parameters.economicAction === "sell" ? l = [0.1, 0.8, 0.1, a.parameters.amount / 50, 0.4] : l = [0.1, 0.1, 0.8, 0.1, 0.3], i.push({
          input: Array.from(c),
          output: l
        });
      }
    return i;
  }
  /**
   * Generate mock economic state for training
   */
  generateMockEconomicState(t, e) {
    const i = t.initialWealth.min + Math.random() * (t.initialWealth.max - t.initialWealth.min), n = 30 + Math.random() * 40;
    let o = 50, r = 0.1;
    switch (t.marketConditions) {
      case "bull":
        o = 50 + e * 0.5, r = 0.05;
        break;
      case "bear":
        o = 100 - e * 0.3, r = 0.08;
        break;
      case "volatile":
        o = 50 + Math.sin(e * 0.1) * 20, r = 0.3;
        break;
      case "stable":
        o = 50 + Math.sin(e * 0.01) * 5, r = 0.02;
        break;
    }
    const a = o + (Math.random() - 0.5) * r * o, c = Math.floor(Math.random() * Math.min(8, t.agentCount - 1)), l = Array.from({ length: c }, () => ({
      id: Math.random().toString(),
      position: { x: Math.random() * 1e3, y: Math.random() * 1e3 },
      getProperty: (h) => {
        switch (h) {
          case "resources":
            return 30 + Math.random() * 40;
          case "wealth":
            return t.initialWealth.min + Math.random() * (t.initialWealth.max - t.initialWealth.min);
          case "recentEconomicActivity":
            return ["buy", "sell", "hold"][Math.floor(Math.random() * 3)];
          case "tradingMomentum":
            return (Math.random() - 0.5) * 0.6;
          default:
            return Math.random();
        }
      }
    }));
    return {
      position: { x: Math.random() * 1e3, y: Math.random() * 1e3 },
      properties: {
        resources: n,
        wealth: i,
        marketPrice: a,
        timeSinceLastTrade: Math.random() * 50,
        tradeSuccessRate: 0.3 + Math.random() * 0.4
      },
      environment: {
        bounds: { width: 1e3, height: 1e3 },
        currentStep: e,
        globalProperties: { marketPrice: a },
        localDensity: c
      },
      neighbors: l
    };
  }
}
class ku {
  // Tendency to connect with popular agents
  constructor() {
    this.isLoaded = !1, this.homophilyStrength = 0.7, this.proximityWeight = 0.5, this.popularityBias = 0.3, this.inputFeatures = [
      "similarity_score",
      "geographic_distance",
      "mutual_connections",
      "target_popularity",
      "target_activity_level",
      "connection_capacity",
      "social_energy",
      "trust_level",
      "interaction_history"
    ], this.outputActions = [
      "connect_probability",
      "disconnect_probability",
      "strengthen_probability",
      "connection_type",
      "interaction_intensity"
    ];
  }
  async predict(t) {
    return this.model && this.isLoaded ? this.predictWithML(t) : this.predictWithRules(t);
  }
  /**
   * ML-based prediction
   */
  async predictWithML(t) {
    try {
      const e = this.findConnectionCandidates(t);
      if (e.length === 0)
        return this.createNoActionResponse();
      const i = await this.evaluateCandidatesWithML(t, e);
      return this.createNetworkAction(i, t);
    } catch (e) {
      return console.warn("ML prediction failed, falling back to rules:", e), this.predictWithRules(t);
    }
  }
  /**
   * Rule-based network formation prediction
   */
  predictWithRules(t) {
    const e = this.getCurrentConnections(t), i = this.findConnectionCandidates(t);
    if (i.length === 0)
      return this.createNoActionResponse();
    const n = i.map((r) => ({
      agent: r,
      score: this.evaluateConnectionCandidate(t, r, e)
    }));
    n.sort((r, a) => a.score.totalScore - r.score.totalScore);
    const o = n[0];
    return o && o.score.totalScore > 0.6 ? this.createConnectionAction(o, t) : o && o.score.totalScore < 0.2 && e.length > 0 ? this.createDisconnectionAction(t, e) : this.createMaintenanceAction(t, e);
  }
  /**
   * Find potential agents to connect with
   */
  findConnectionCandidates(t) {
    const e = t.neighbors, i = this.getMaxConnections(t), n = this.getCurrentConnections(t);
    if (n.length >= i)
      return [];
    const o = new Set(n.map((a) => a.id));
    return e.filter((a) => !o.has(a.id)).slice(0, 10);
  }
  /**
   * Get current connections of the agent
   */
  getCurrentConnections(t) {
    const e = t.properties.connectionCount || 0;
    return t.neighbors.slice(0, e);
  }
  /**
   * Get maximum number of connections this agent can maintain
   */
  getMaxConnections(t) {
    const e = t.properties.socialCapacity || 10, i = t.properties.socialEnergy || 50;
    return Math.floor(e * (i / 100));
  }
  /**
   * Evaluate a potential connection candidate
   */
  evaluateConnectionCandidate(t, e, i) {
    const n = this.calculateSimilarity(t, e), o = Math.sqrt(
      (t.position.x - e.position.x) ** 2 + (t.position.y - e.position.y) ** 2
    ), a = Math.max(0, 1 - o / 200), c = this.getCurrentConnections({
      ...t,
      neighbors: [e]
    }), l = this.countMutualConnections(i, c), h = Math.min(l / 5, 1), d = e.getProperty?.("connectionCount") || 0, u = Math.min(d / 20, 1), f = n * this.homophilyStrength + a * this.proximityWeight + h * 0.4 + u * this.popularityBias;
    return {
      similarity: n,
      proximity: a,
      mutualConnections: h,
      popularity: u,
      totalScore: Math.min(f, 1)
    };
  }
  /**
   * Calculate similarity between two agents
   */
  calculateSimilarity(t, e) {
    const i = t.properties, n = {
      energy: e.getProperty?.("energy") || 50,
      resources: e.getProperty?.("resources") || 50,
      autonomy: e.getProperty?.("autonomy") || 50,
      trust: e.getProperty?.("trust") || 50
    };
    let o = 0, r = 0;
    for (const [a, c] of Object.entries(i)) {
      const l = n[a];
      if (typeof c == "number" && typeof l == "number") {
        const h = Math.abs(c - l) / 100;
        o += 1 - h, r++;
      }
    }
    return r > 0 ? o / r : 0.5;
  }
  /**
   * Count mutual connections between two agents
   */
  countMutualConnections(t, e) {
    const i = new Set(t.map((n) => n.id));
    return e.filter((n) => i.has(n.id)).length;
  }
  /**
   * Create connection action
   */
  createConnectionAction(t, e) {
    const i = this.determineConnectionType(t.score), n = Math.min(t.score.totalScore + 0.2, 1);
    return {
      type: "CUSTOM",
      parameters: {
        networkAction: "connect",
        targetId: t.agent.id,
        connectionType: i,
        intensity: n,
        reason: "similarity_proximity"
      },
      confidence: t.score.totalScore
    };
  }
  /**
   * Create disconnection action
   */
  createDisconnectionAction(t, e) {
    return e.length === 0 ? this.createNoActionResponse() : {
      type: "CUSTOM",
      parameters: {
        networkAction: "disconnect",
        targetId: e.reduce((n, o) => {
          const r = o.getProperty?.("connectionStrength") || 0.5, a = n.getProperty?.("connectionStrength") || 0.5;
          return r < a ? o : n;
        }).id,
        reason: "low_value"
      },
      confidence: 0.4
    };
  }
  /**
   * Create maintenance action for existing connections
   */
  createMaintenanceAction(t, e) {
    return e.length === 0 ? this.createNoActionResponse() : {
      type: "INTERACT",
      parameters: {
        targetType: "social",
        targetId: e[Math.floor(Math.random() * e.length)].id,
        intensity: 0.3 + Math.random() * 0.4
      },
      confidence: 0.6
    };
  }
  /**
   * Create no-action response
   */
  createNoActionResponse() {
    return {
      type: "CHANGE_PROPERTY",
      parameters: {
        property: "socialEnergy",
        delta: 1
        // Small recovery
      },
      confidence: 0.3
    };
  }
  /**
   * Determine type of connection to form
   */
  determineConnectionType(t) {
    return t.similarity > 0.8 ? "close_friend" : t.proximity > 0.7 ? "neighbor" : t.mutualConnections > 0.5 ? "mutual_friend" : "acquaintance";
  }
  /**
   * Evaluate candidates using ML model
   */
  async evaluateCandidatesWithML(t, e) {
    return (await Promise.all(
      e.map(async (n) => {
        const o = this.encodeNetworkState(t, n), r = this.model.predict(o), a = r.dataSync()[0];
        return o.dispose(), r.dispose(), { agent: n, score: { totalScore: a } };
      })
    )).reduce((n, o) => {
      const r = o.score?.totalScore ?? 0, a = n.score?.totalScore ?? 0;
      return r > a ? o : n;
    });
  }
  /**
   * Create network action from ML evaluation
   */
  createNetworkAction(t, e) {
    return t.score.totalScore > 0.7 ? this.createConnectionAction(t, e) : this.createMaintenanceAction(e, this.getCurrentConnections(e));
  }
  /**
   * Encode agent state and candidate for ML model
   */
  encodeNetworkState(t, e) {
    const i = this.getCurrentConnections(t), n = this.evaluateConnectionCandidate(t, e, i), o = this.countMutualConnections(i, [e]), r = Math.min((e.getProperty?.("connectionCount") || 0) / 20, 1), a = Math.min((e.getProperty?.("activityLevel") || 50) / 100, 1), c = Math.max(0, this.getMaxConnections(t) - i.length) / 10, l = (t.properties.socialEnergy || 50) / 100, h = (t.properties.trust || 50) / 100, d = Math.min((t.properties.interactionHistory || 0) / 100, 1), u = [
      n.similarity,
      // Similarity score [0-1]
      1 - n.proximity,
      // Geographic distance (inverted) [0-1]
      o / 5,
      // Mutual connections [0-1]
      r,
      // Target popularity [0-1]
      a,
      // Target activity level [0-1]
      c,
      // Available connection capacity [0-1]
      l,
      // Social energy [0-1]
      h,
      // Trust level [0-1]
      d
      // Interaction history [0-1]
    ];
    return L.tensor2d([u]);
  }
  async load(t) {
    try {
      this.model = await L.loadLayersModel(t), this.isLoaded = !0, console.log("NetworkFormationModel loaded successfully");
    } catch (e) {
      console.warn("Failed to load NetworkFormationModel, using rule-based fallback:", e), this.isLoaded = !1;
    }
  }
  getRequiredInputs() {
    return [...this.inputFeatures];
  }
  getOutputActions() {
    return [...this.outputActions];
  }
  dispose() {
    this.model && (this.model.dispose(), this.model = void 0), this.isLoaded = !1;
  }
  /**
   * Configure network formation parameters
   */
  configure(t) {
    t.homophilyStrength !== void 0 && (this.homophilyStrength = Math.max(0, Math.min(1, t.homophilyStrength))), t.proximityWeight !== void 0 && (this.proximityWeight = Math.max(0, Math.min(1, t.proximityWeight))), t.popularityBias !== void 0 && (this.popularityBias = Math.max(0, Math.min(1, t.popularityBias)));
  }
  /**
   * Generate training data for network formation model
   */
  generateTrainingData(t, e = 150) {
    const i = [];
    for (const n of t)
      for (let o = 0; o < e; o++) {
        const { state: r, candidate: a } = this.generateMockNetworkState(n, o), c = this.predictWithRules(r), l = this.encodeNetworkState(r, a).dataSync();
        let h;
        c.parameters.networkAction === "connect" ? h = [0.8, 0.1, 0.6, 0.7, c.parameters.intensity || 0.5] : c.parameters.networkAction === "disconnect" ? h = [0.1, 0.8, 0.2, 0.3, 0.2] : h = [0.3, 0.2, 0.8, 0.5, 0.4], i.push({
          input: Array.from(l),
          output: h
        });
      }
    return i;
  }
  /**
   * Generate mock network state for training
   */
  generateMockNetworkState(t, e) {
    let i;
    switch (t.networkDensity) {
      case "sparse":
        i = 2;
        break;
      case "medium":
        i = 5;
        break;
      case "dense":
        i = 8;
        break;
      default:
        i = 5;
    }
    const n = Math.floor(i * (0.5 + Math.random())), o = 30 + Math.random() * 40, r = 30 + Math.random() * 40, a = 30 + Math.random() * 40, c = t.homophilyLevel === "high" ? 0.7 + Math.random() * 0.3 : t.homophilyLevel === "medium" ? 0.4 + Math.random() * 0.4 : Math.random() * 0.6, l = {
      id: "candidate_" + Math.random(),
      position: {
        x: Math.random() * 1e3,
        y: Math.random() * 1e3
      },
      getProperty: (d) => {
        switch (d) {
          case "energy":
            return c * 70 + Math.random() * 30;
          case "trust":
            return c * r + Math.random() * 20;
          case "autonomy":
            return c * a + Math.random() * 20;
          case "connectionCount":
            return Math.floor(i * (0.5 + Math.random()));
          case "activityLevel":
            return 30 + Math.random() * 40;
          default:
            return Math.random() * 100;
        }
      }
    };
    return { state: {
      position: { x: Math.random() * 1e3, y: Math.random() * 1e3 },
      properties: {
        socialEnergy: o,
        trust: r,
        autonomy: a,
        connectionCount: n,
        socialCapacity: 8 + Math.floor(Math.random() * 7),
        interactionHistory: Math.random() * 50
      },
      environment: {
        bounds: { width: 1e3, height: 1e3 },
        currentStep: e,
        localDensity: i
      },
      neighbors: [l]
    }, candidate: l };
  }
}
const Yd = {
  space: ["a grid of cells", "an open plane", "connections only"],
  edges: ["wrap round", "bounce back", "fall out"],
  "kinds of agent": ["one kind", "two kinds", "several kinds"],
  noticing: ["the eight cells around", "the four cells around", "anyone within a distance", "those it is connected to"],
  moving: ["stays put", "wanders", "moves to an empty cell when unhappy", "goes towards a place", "keeps away from others"],
  connections: ["a ring", "at random", "to the nearest"],
  rule: ["too few like me, so I move", "copy the majority", "meet halfway", "pass it on", "rest when tired", "a small model chooses"],
  turns: ["one by one, in a new random order each step", "one by one, in the same order each step", "all at once"],
  watching: ["the picture", "a count of each kind over time", "how mixed the neighbourhoods are", "how far opinions are spread"],
  ending: ["runs until stopped", "stops after a number of steps", "stops when nothing changes"],
  chance: ["the same each run", "different each run"]
}, ho = ["name", "space", "edges", "kinds of agent", "noticing", "moving", "connections", "rule", "turns", "watching", "ending", "chance"], xt = "a small model chooses", Ai = "too few like me, so I move", Pe = "moves to an empty cell when unhappy", xn = "those it is connected to", ie = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]], Xd = [[-1, 0], [1, 0], [0, -1], [0, 1]], uo = [
  { type: "MOVE", parameters: { dx: 0, dy: -1 } },
  { type: "MOVE", parameters: { dx: 0, dy: 1 } },
  { type: "MOVE", parameters: { dx: -1, dy: 0 } },
  { type: "MOVE", parameters: { dx: 1, dy: 0 } }
], Ud = { type: "CHANGE_PROPERTY", parameters: { property: "waiting", absolute: 1 } }, ri = (s, t) => ({ x: s, y: t }), O = (s, t) => typeof s == "number" && Number.isFinite(s) ? s : t, fo = (s, t) => s + R() * (t - s);
class qd extends yo {
  constructor() {
    super(...arguments), this.index = 0, this.kindName = "", this.kindIndex = 0, this.opinion = 0, this.energy = 0, this.resting = !1, this.unhappy = !1, this.alive = !0, this.layout = { x: 0, y: 0 }, this.pending = null, this.tree = null;
  }
}
class Gd extends Wd {
}
function Du(s) {
  return Kd(s), new Qd(s);
}
function j(s) {
  throw new Error(`runModel: ${s}`);
}
function Kd(s) {
  for (const h of Object.keys(s))
    ho.includes(h) || j(`'${h}' is not a section of an agent-based model (the sections are ${ho.join(", ")})`);
  const t = (h, d) => {
    const u = Yd[h];
    (typeof d != "string" || !u?.includes(d)) && j(`'${String(d)}' is not an element of '${h}' (the elements are ${u?.join(", ")})`);
  };
  s.space || j("a model needs a 'space'"), t("space", s.space.element), s.edges && t("edges", s.edges.element);
  const e = s["kinds of agent"];
  e || j("a model needs 'kinds of agent'"), t("kinds of agent", e.element);
  const i = e.kinds ?? [], n = { "one kind": [1, 1], "two kinds": [2, 2], "several kinds": [3, 5] }[e.element];
  (i.length < n[0] || i.length > n[1]) && j(`'${e.element}' needs ${n[0] === n[1] ? n[0] : `${n[0]} to ${n[1]}`} named kinds, and ${i.length} were given`);
  const o = /* @__PURE__ */ new Set();
  for (const h of i)
    (!h.name || o.has(h.name)) && j(`each kind needs a name of its own ('${h.name}')`), o.add(h.name), (!Number.isInteger(h.count) || h.count < 0) && j(`kind '${h.name}' needs a whole number of agents`);
  s.noticing && t("noticing", s.noticing.element), s.connections && t("connections", s.connections.element), s.turns && t("turns", s.turns.element), s.ending && t("ending", s.ending.element), s.chance && t("chance", s.chance.element);
  for (const h of s.watching ?? [])
    t("watching", h.element);
  const r = s.space.element, a = s.noticing?.element;
  a && r === "a grid of cells" && a === "anyone within a distance" && j("'anyone within a distance' is for an open plane; a grid notices the cells around"), a && r === "an open plane" && (a === "the eight cells around" || a === "the four cells around") && j(`'${a}' is for a grid of cells; an open plane notices anyone within a distance`), r === "connections only" && a && a !== xn && j(`with 'connections only', an agent can notice only those it is connected to, not '${a}'`), a === xn && !s.connections && j("'those it is connected to' needs 'connections' to say who is linked to whom"), r === "connections only" && !s.connections && j("'connections only' needs 'connections' to say who is linked to whom");
  for (const [h, d] of Object.entries(s.moving ?? {}))
    o.has(h) || j(`'moving' names a kind '${h}' that is not one of the kinds`), t("moving", d.element), r === "connections only" && d.element !== "stays put" && j(`'${d.element}' needs places, and with 'connections only' there are none: an agent can only stay put`), d.element === Pe && r !== "a grid of cells" && j(`'${Pe}' is for a grid of cells`), d.element === "keeps away from others" && !a && j("'keeps away from others' needs 'noticing' to say who counts as near");
  const c = s.rule ?? [];
  for (const h of c) {
    t("rule", h.element);
    for (const d of h.kinds ?? [])
      o.has(d) || j(`rule '${h.element}' names a kind '${d}' that is not one of the kinds`);
    if (h.element === "pass it on" && h.spreads !== void 0 && !o.has(h.spreads) && j(`'pass it on' spreads '${h.spreads}', which is not one of the kinds`), ["too few like me, so I move", "copy the majority", "meet halfway", "pass it on"].includes(h.element) && !a && j(`'${h.element}' needs 'noticing' to say who counts as a neighbour`), h.element === xt) {
      for (const d of h.kinds ?? [...o])
        s.moving?.[d] && j(`'${xt}' already decides how '${d}' moves; leave 'moving' empty for it`);
      r === "connections only" && j(`'${xt}' chooses moves, and with 'connections only' there is nowhere to move`);
    }
  }
  const l = c.find((h) => h.element === Ai);
  if (l && ((l.kinds ?? [...o]).some((d) => s.moving?.[d]?.element === Pe) || j(`'${Ai}' needs 'moving' to say '${Pe}' for at least one kind it covers`)), r === "a grid of cells") {
    const h = O(s.space.width, 20), d = O(s.space.height, 20), u = i.reduce((f, g) => f + g.count, 0);
    u > h * d && j(`${u} agents cannot fit in ${h * d} cells`);
  }
}
class Qd {
  constructor(t) {
    this.config = t, this.env = null, this.network = new Zi({ maxConnections: 1e5, enableAutoDecay: !1 }), this.agents = [], this.byId = /* @__PURE__ */ new Map(), this.scheduler = new Ji(), this.stepNumber = 0, this.changedLast = 0, this.finished = !1, this.ready = Promise.resolve(), this.choosers = [], this.twins = /* @__PURE__ */ new Map(), this.spaceKind = t.space.element;
    const e = this.spaceKind === "a grid of cells";
    this.width = Math.max(1, Math.floor(O(t.space.width, e ? 20 : this.spaceKind === "an open plane" ? 600 : 1))), this.height = Math.max(1, Math.floor(O(t.space.height, e ? 20 : this.spaceKind === "an open plane" ? 400 : 1))), this.edges = t.edges?.element ?? "bounce back", this.kindNames = t["kinds of agent"].kinds.map((i) => i.name), this.build();
  }
  get ended() {
    return this.finished;
  }
  get hasModel() {
    return (this.config.rule ?? []).some((t) => t.element === xt);
  }
  // ---- building -------------------------------------------------------------------------------------------------------
  build() {
    const { config: t } = this;
    t.chance?.element === "the same each run" ? Bn(O(t.chance.seed, 1)) : Bn(null), this.disposeModels(), this.network = new Zi({ maxConnections: 1e5, enableAutoDecay: !1 }), this.agents = [], this.byId = /* @__PURE__ */ new Map(), this.twins = /* @__PURE__ */ new Map(), this.stepNumber = 0, this.changedLast = 0, this.finished = !1, this.scheduler = t.turns?.element === "one by one, in the same order each step" ? new Vn("creation") : new Ji();
    let e = [];
    if (this.spaceKind === "a grid of cells") {
      this.env = new Zt({ width: this.width, height: this.height, boundaryType: "absorbing", rows: this.height, cols: this.width, neighborhoodType: "moore", allowMultipleOccupancy: !1 });
      for (let n = 0; n < this.height; n++)
        for (let o = 0; o < this.width; o++)
          e.push({ row: n, col: o });
      e = this.shuffled(e);
    } else
      this.spaceKind === "an open plane" ? this.env = new se({ width: this.width, height: this.height, boundaryType: this.edges === "wrap round" ? "periodic" : "reflective", enableSpatialIndex: !0, maxObjectsPerNode: 10, maxTreeDepth: 6 }) : this.env = null;
    let i = 0;
    if (t["kinds of agent"].kinds.forEach((n, o) => {
      const [r, a] = n.opinion ?? [0, 1], [c, l] = n.energy ?? [50, 100];
      for (let h = 0; h < n.count; h++) {
        const d = `${n.name}-${h}`, u = new qd(d, {}, ri(0, 0), { maxSpeed: O(t.moving?.[n.name]?.speed, 2), friction: 0.9 });
        u.index = i++, u.kindName = n.name, u.kindIndex = o, u.opinion = fo(r, a), u.energy = fo(c, l), this.agents.push(u), this.byId.set(d, u);
      }
    }), this.scheduler instanceof Vn && this.scheduler.cacheCreationOrder(this.agents), this.env instanceof Zt)
      this.agents.forEach((n, o) => this.env instanceof Zt && this.env.addAgent(n, this.env.gridToPosition(e[o])));
    else if (this.env instanceof se)
      for (const n of this.agents)
        this.env.addAgent(n, ri(R() * this.width, R() * this.height));
    if (this.env === null && this.layOut(), this.connect(), this.config.rule?.some((n) => n.element === "rest when tired"))
      for (const n of this.agents)
        n.tree = this.treeFor(n);
    this.hasModel && this.setUpModels();
  }
  shuffled(t) {
    for (let e = t.length - 1; e > 0; e--) {
      const i = Math.floor(R() * (e + 1));
      [t[e], t[i]] = [t[i], t[e]];
    }
    return t;
  }
  link(t, e) {
    t !== e && (this.network.addConnection(t.id, e.id, ot.SUPPORTIVE, 0.5), this.network.addConnection(e.id, t.id, ot.SUPPORTIVE, 0.5));
  }
  /** Links agents by the config's 'connections' element. */
  connect() {
    const t = this.config.connections;
    if (!t)
      return;
    const e = this.agents.length, i = this.agents;
    if (t.element === "a ring") {
      const n = Math.max(1, Math.floor(O(t.reach, 2))), o = O(t.shortcuts, 0);
      for (let r = 0; r < e; r++)
        for (let a = 1; a <= n; a++) {
          let c = (r + a) % e;
          o > 0 && R() < o && (c = Math.floor(R() * e)), this.link(i[r], i[c]);
        }
    } else if (t.element === "at random") {
      const n = O(t.chance, 0.1);
      for (let o = 0; o < e; o++)
        for (let r = o + 1; r < e; r++)
          R() < n && this.link(i[o], i[r]);
    } else {
      const n = Math.max(1, Math.floor(O(t.count, 3)));
      for (const o of i) {
        const r = i.filter((a) => a !== o).map((a) => ({ o: a, d: this.distanceBetween(o, a) })).sort((a, c) => a.d - c.d).slice(0, n);
        for (const { o: a } of r)
          this.link(o, a);
      }
    }
  }
  place(t) {
    if (this.env instanceof Zt) {
      const e = this.env.getAgentGridCoordinate(t);
      return { x: e?.col ?? 0, y: e?.row ?? 0 };
    }
    return this.env instanceof se ? { x: t.position.x, y: t.position.y } : t.layout;
  }
  distanceBetween(t, e) {
    const i = this.place(t), n = this.place(e);
    return Math.hypot(i.x - n.x, i.y - n.y);
  }
  /** With no space to stand in, a ring is drawn round a circle and other connections are scattered over a square. */
  layOut() {
    const t = this.agents.length;
    this.agents.forEach((e, i) => {
      e.layout = this.config.connections?.element === "a ring" ? { x: 0.5 + 0.42 * Math.cos(i / t * Math.PI * 2 - Math.PI / 2), y: 0.5 + 0.42 * Math.sin(i / t * Math.PI * 2 - Math.PI / 2) } : { x: R(), y: R() };
    });
  }
  // ---- who is near --------------------------------------------------------------------------------------------------------
  cellAt(t, e) {
    return t >= 0 && t < this.height && e >= 0 && e < this.width ? { row: t, col: e } : this.edges === "wrap round" ? { row: (t + this.height) % this.height, col: (e + this.width) % this.width } : this.edges === "fall out" ? "out" : null;
  }
  neighboursOf(t) {
    const e = this.config.noticing?.element;
    if (!e || !t.alive)
      return [];
    if (e === xn) {
      const i = [];
      for (const n of this.network.getConnections(t.id)) {
        const o = this.byId.get(n.target);
        o?.alive && i.push(o);
      }
      return i;
    }
    if (this.env instanceof Zt) {
      const i = this.env.getAgentGridCoordinate(t);
      if (!i)
        return [];
      const n = [], o = /* @__PURE__ */ new Set([t]);
      for (const [r, a] of e === "the four cells around" ? Xd : ie) {
        const c = this.cellAt(i.row + r, i.col + a);
        if (!(c === null || c === "out"))
          for (const l of this.env.getAgentsAtCell(c))
            o.has(l) || (o.add(l), n.push(l));
      }
      return n;
    }
    if (this.env instanceof se) {
      const i = O(this.config.noticing?.distance, 30);
      return this.env.findNeighbors(t.position, i, { filterFn: (n) => n !== t }).items;
    }
    return [];
  }
  neighbours(t) {
    const e = this.byId.get(t);
    return e ? this.neighboursOf(e).map((i) => i.id) : [];
  }
  likeShare(t, e) {
    return e.length === 0 ? null : e.filter((i) => i.kindName === t.kindName).length / e.length;
  }
  // ---- rules ----------------------------------------------------------------------------------------------------------------
  rulesFor(t, e) {
    return (this.config.rule ?? []).filter((i) => (e === void 0 || i.element === e) && (!i.kinds || i.kinds.includes(t.kindName)));
  }
  decide(t) {
    const e = this.rulesFor(t).filter((o) => o.element !== "rest when tired" && o.element !== xt), i = {};
    if (e.length === 0)
      return i;
    const n = this.neighboursOf(t);
    for (const o of e)
      if (o.element === Ai) {
        const r = this.likeShare(t, n);
        i.unhappy = r !== null && r < O(o.threshold, 0.4);
      } else if (o.element === "copy the majority") {
        const r = /* @__PURE__ */ new Map();
        for (const l of n)
          r.set(l.kindName, (r.get(l.kindName) ?? 0) + 1);
        const a = Math.max(0, ...r.values()), c = [...r].filter(([, l]) => l === a).map(([l]) => l);
        a > 0 && !c.includes(t.kindName) && (i.kind = c[Math.floor(R() * c.length)]);
      } else if (o.element === "meet halfway") {
        const r = O(o.tolerance, 0.3), a = n.filter((c) => Math.abs(c.opinion - t.opinion) <= r);
        if (a.length > 0) {
          const c = a.reduce((l, h) => l + h.opinion, 0) / a.length;
          i.opinion = t.opinion + O(o.pull, 0.5) * (c - t.opinion);
        }
      } else if (o.element === "pass it on") {
        const r = o.spreads ?? this.kindNames[0], a = n.filter((c) => c.kindName === r).length;
        t.kindName !== r && a > 0 && R() < 1 - Math.pow(1 - O(o.chance, 0.5), a) && (i.kind = r);
      }
    return i;
  }
  settle(t, e) {
    e.kind !== void 0 && e.kind !== t.kindName && (t.kindName = e.kind, t.kindIndex = this.kindNames.indexOf(e.kind), this.changedLast++), e.opinion !== void 0 && Math.abs(e.opinion - t.opinion) > 1e-9 && (t.opinion = e.opinion, this.changedLast++), e.unhappy !== void 0 && (t.unhappy = e.unhappy);
  }
  // ---- moving ---------------------------------------------------------------------------------------------------------------
  treeFor(t) {
    const e = () => this.rulesFor(t, "rest when tired")[0], i = new ai("rest").addChild(new xe("tired?", () => {
      const o = e();
      return o !== void 0 && (t.resting || t.energy < O(o.tired, 20));
    })).addChild(new ut("rest", () => {
      const o = e();
      return t.resting = !0, t.energy = Math.min(100, t.energy + O(o.recovery, 1.5)), t.energy >= O(o.rested, 80) ? (t.resting = !1, U.SUCCESS) : U.RUNNING;
    })), n = new ut("move", () => {
      t.resting = !1, this.move(t);
      const o = e();
      return o && (t.energy = Math.max(0, t.energy - O(o.spend, 0.3))), U.SUCCESS;
    });
    return new Pi(new tn("root").addChild(i).addChild(n));
  }
  act(t) {
    const e = this.place(t);
    if (t.tree && this.rulesFor(t, "rest when tired").length > 0 ? t.tree.execute(t) : this.move(t), !t.alive) {
      this.changedLast++;
      return;
    }
    const i = this.place(t);
    (e.x !== i.x || e.y !== i.y) && this.changedLast++;
  }
  remove(t) {
    t.alive = !1, this.env?.removeAgent(t);
  }
  move(t) {
    const e = this.config.moving?.[t.kindName] ?? (t.pending ? { element: xt } : void 0);
    !e || e.element === "stays put" || (this.env instanceof Zt ? this.moveOnGrid(t, this.env, e) : this.env instanceof se && this.moveOnPlane(t, this.env, e));
  }
  /** The cell one step from here, or 'out' when it is over the border and agents fall out, or null when there is none. */
  stepFrom(t, e, i) {
    const n = this.env.getAgentGridCoordinate(t);
    return this.cellAt(n.row + e, n.col + i);
  }
  moveOnGrid(t, e, i) {
    const n = (r) => {
      r === "out" ? this.remove(t) : r && e.canPlaceAgent(r) && e.placeAgentAtCell(t, r);
    }, o = () => {
      const [r, a] = ie[Math.floor(R() * ie.length)];
      n(this.stepFrom(t, r, a));
    };
    if (i.element === xt) {
      const r = t.pending;
      t.pending = null, r?.type === "MOVE" && n(this.stepFrom(t, O(r.parameters.dy, 0), O(r.parameters.dx, 0)));
    } else if (i.element === "wanders")
      o();
    else if (i.element === Pe) {
      if (!t.unhappy)
        return;
      const r = e.getEmptyCells();
      r.length > 0 && e.placeAgentAtCell(t, r[Math.floor(R() * r.length)]);
    } else if (i.element === "goes towards a place") {
      const r = e.getAgentGridCoordinate(t), a = { row: Math.round(O(i.y, 0.5) * (this.height - 1)), col: Math.round(O(i.x, 0.5) * (this.width - 1)) }, c = (d, u) => Math.hypot(d - a.row, u - a.col);
      if (i.reach !== void 0 && c(r.row, r.col) > O(i.reach, 1 / 0))
        return o();
      let l = null, h = c(r.row, r.col);
      for (const [d, u] of ie) {
        const f = this.cellAt(r.row + d, r.col + u);
        if (f === "out") {
          if (c(r.row + d, r.col + u) < h) {
            this.remove(t);
            return;
          }
          continue;
        }
        f && e.canPlaceAgent(f) && c(f.row, f.col) < h && (l = f, h = c(f.row, f.col));
      }
      l && e.placeAgentAtCell(t, l);
    } else if (i.element === "keeps away from others") {
      const r = e.getAgentGridCoordinate(t), a = (h, d) => {
        let u = 0;
        for (const [f, g] of ie) {
          const p = this.cellAt(h + f, d + g);
          p && p !== "out" && (u += e.getAgentsAtCell(p).filter((m) => m !== t).length);
        }
        return u;
      };
      let c = a(r.row, r.col), l = [];
      for (const [h, d] of ie) {
        const u = this.cellAt(r.row + h, r.col + d);
        if (!u || u === "out" || !e.canPlaceAgent(u))
          continue;
        const f = a(u.row, u.col);
        f < c ? (c = f, l = [u]) : f === c && l.length > 0 && l.push(u);
      }
      l.length > 0 && e.placeAgentAtCell(t, l[Math.floor(R() * l.length)]);
    }
  }
  moveOnPlane(t, e, i) {
    const n = O(i.strength, 0.5);
    if (i.element === xt) {
      const o = t.pending;
      if (t.pending = null, o?.type !== "MOVE")
        return;
      const r = O(this.config.rule?.find((a) => a.element === xt)?.stride, 5);
      t.setPosition(ri(t.position.x + O(o.parameters.dx, 0) * r, t.position.y + O(o.parameters.dy, 0) * r));
    } else if (i.element === "wanders")
      t.wander(n), t.step();
    else if (i.element === "goes towards a place") {
      const o = ri(O(i.x, 0.5) * this.width, O(i.y, 0.5) * this.height);
      i.reach !== void 0 && e.distance(t.position, o) > O(i.reach, 1 / 0) ? t.wander(0.3) : t.moveToward(o, n), t.step();
    } else if (i.element === "keeps away from others") {
      for (const o of this.neighboursOf(t))
        t.moveAway(o.position, n);
      t.step();
    }
    this.keepOnPlane(t, e);
  }
  keepOnPlane(t, e) {
    const { x: i, y: n } = t.position;
    this.edges === "fall out" && (i < 0 || i > this.width || n < 0 || n > this.height) ? this.remove(t) : e.moveAgent(t, t.position);
  }
  // ---- stepping -----------------------------------------------------------------------------------------------------------------
  order() {
    return this.scheduler.schedule(this.agents.filter((t) => t.alive));
  }
  finishStep() {
    this.stepNumber++;
    const t = this.config.ending;
    t?.element === "stops after a number of steps" && this.stepNumber >= O(t.steps, 100) && (this.finished = !0), t?.element === "stops when nothing changes" && this.changedLast === 0 && (this.finished = !0);
  }
  step() {
    if (this.hasModel)
      return this.stepWithModels();
    if (this.finished)
      return;
    this.changedLast = 0;
    const t = this.order();
    if (this.config.turns?.element === "all at once") {
      const e = t.map((i) => this.decide(i));
      t.forEach((i, n) => this.settle(i, e[n]));
      for (const i of t)
        i.alive && this.act(i);
    } else
      for (const e of t)
        e.alive && (this.settle(e, this.decide(e)), this.act(e));
    this.finishStep();
  }
  async stepWithModels() {
    if (this.finished)
      return;
    await this.ready, this.changedLast = 0;
    const t = this.order(), e = this.config.turns?.element === "all at once", i = e ? t.map((o) => this.decide(o)) : [], n = e ? await Promise.all(t.map((o) => this.choose(o))) : [];
    if (e) {
      t.forEach((o, r) => {
        this.settle(o, i[r]), o.pending = n[r] ?? null;
      });
      for (const o of t)
        o.alive && this.act(o);
    } else
      for (const o of t)
        o.alive && (this.settle(o, this.decide(o)), o.pending = await this.choose(o), this.act(o));
    this.finishStep();
  }
  // ---- a small model chooses ---------------------------------------------------------------------------------------------------
  setUpModels() {
    const t = [], e = /* @__PURE__ */ new Set();
    for (const o of (this.config.rule ?? []).filter((r) => r.element === xt))
      for (const r of o.kinds ?? this.kindNames) {
        if (e.has(r))
          continue;
        e.add(r);
        const a = bn.create(4, uo.length), c = new bn(a, (l) => [l.properties.px ?? 0, l.properties.py ?? 0, l.properties.opinion ?? 0, l.properties.like ?? 0], O(o.threshold, 0));
        this.choosers.push(c), t.push({ kind: r, model: c, actions: uo, none: Ud });
      }
    const i = [];
    for (const o of this.agents) {
      if (!e.has(o.kindName))
        continue;
      const r = new Gd(`${o.id}-twin`, { kind: o.kindName });
      this.twins.set(o, r), i.push(r);
    }
    const n = new br(t);
    this.ready = n.assign(i);
  }
  async choose(t) {
    const e = this.twins.get(t);
    if (!e)
      return null;
    const i = this.place(t), n = this.neighboursOf(t);
    e.setProperty("kind", t.kindName), e.setProperty("px", i.x / Math.max(1, this.spaceKind === "a grid of cells" ? this.width - 1 : this.width)), e.setProperty("py", i.y / Math.max(1, this.spaceKind === "a grid of cells" ? this.height - 1 : this.height)), e.setProperty("opinion", t.opinion), e.setProperty("like", this.likeShare(t, n) ?? 0);
    let o = null;
    const r = ({ action: a }) => {
      o = a;
    };
    return e.once("mlPrediction", r), e.once("fallbackUsed", r), await e.step(), e.off("mlPrediction", r), e.off("fallbackUsed", r), o;
  }
  disposeModels() {
    for (const t of this.choosers)
      t.dispose();
    this.choosers = [];
  }
  dispose() {
    this.disposeModels();
  }
  // ---- reading --------------------------------------------------------------------------------------------------------------------
  reset() {
    this.build();
  }
  state() {
    const t = this.agents.filter((n) => n.alive), e = new Map(t.map((n, o) => [n.id, o])), i = [];
    if (this.config.connections)
      for (const n of this.network.getAllConnections()) {
        const o = e.get(n.source), r = e.get(n.target);
        o !== void 0 && r !== void 0 && o < r && i.push([o, r]);
      }
    return {
      step: this.stepNumber,
      space: { kind: this.spaceKind, width: this.width, height: this.height },
      kinds: [...this.kindNames],
      links: i,
      agents: t.map((n) => ({ id: n.id, kind: n.kindName, kindIndex: n.kindIndex, ...this.place(n), opinion: n.opinion, energy: n.energy, resting: n.resting, unhappy: n.unhappy }))
    };
  }
  metrics() {
    const t = this.agents.filter((c) => c.alive), e = {};
    for (const c of this.kindNames)
      e[c] = 0;
    for (const c of t)
      e[c.kindName] = (e[c.kindName] ?? 0) + 1;
    let i = 0, n = 0, o = 0;
    const r = this.config.noticing !== void 0;
    for (const c of t) {
      if (!r)
        break;
      const l = this.likeShare(c, this.neighboursOf(c));
      l !== null && (i += l, n++);
      const h = this.rulesFor(c, Ai)[0];
      h && l !== null && l < O(h.threshold, 0.4) && o++;
    }
    const a = t.map((c) => c.opinion);
    return {
      step: this.stepNumber,
      population: t.length,
      counts: e,
      mixed: n ? i / n : 0,
      spread: a.length ? Math.max(...a) - Math.min(...a) : 0,
      unhappy: o,
      changed: this.changedLast,
      ended: this.finished
    };
  }
}
class Jd {
  constructor(t = {}) {
    this.definitionStates = /* @__PURE__ */ new Map(), this.animations = /* @__PURE__ */ new Map(), this.requiredProperties = [
      "autonomy",
      "resources",
      "socialCapital",
      "type",
      "vulnerability"
    ], this.config = {
      showIncomplete: !0,
      showProgress: !0,
      highlightMissing: !0,
      animateChanges: !0,
      opacity: {
        complete: 255,
        incomplete: 180,
        missing: 100
      },
      ...t
    };
  }
  /**
   * Update definition state for an agent
   * Call whenever agent properties change
   */
  updateAgentDefinition(t) {
    const e = Object.keys(t.getAllProperties()), i = this.requiredProperties.filter(
      (c) => !e.includes(c)
    ), n = e.length / this.requiredProperties.length, o = i.length === 0, r = {
      agentId: t.id,
      completeness: Math.min(1, n),
      requiredProperties: [...this.requiredProperties],
      definedProperties: [...e],
      missingProperties: [...i],
      lastModified: Date.now(),
      isComplete: o
    }, a = this.definitionStates.get(t.id);
    a && a.completeness !== r.completeness && this.triggerAnimation(t.id), this.definitionStates.set(t.id, r);
  }
  /**
   * Remove agent from definition tracking
   */
  removeAgentDefinition(t) {
    this.definitionStates.delete(t), this.animations.delete(t);
  }
  /**
   * Render agent with definition extent visualization
   */
  renderAgentWithDefinition(t, e, i, n) {
    const o = this.definitionStates.get(e.id);
    if (!o)
      return this.updateAgentDefinition(e), this.renderAgentWithDefinition(
        t,
        e,
        i,
        n
      );
    if (!this.config.showIncomplete && !o.isComplete)
      return;
    const r = this.calculateDefinitionVisuals(
      t,
      o,
      n
    );
    t.push(), t.translate(i.x, i.y), this.renderAgentBase(t, e, r), this.config.showProgress && this.renderProgressIndicator(t, o, r), this.config.highlightMissing && !o.isComplete && this.renderMissingPropertiesIndicator(t, o, r), this.config.animateChanges && this.renderAnimationEffects(t, e.id, r), t.pop();
  }
  /**
   * Calculate visual properties based on definition state
   */
  calculateDefinitionVisuals(t, e, i) {
    const n = e.completeness;
    let o, r, a;
    e.isComplete ? (o = t.color(40, 167, 69), r = i.color || t.color(100, 150, 255), a = this.config.opacity.complete) : n > 0.5 ? (o = t.color(255, 165, 0), r = i.color || t.color(100, 150, 255), a = this.config.opacity.incomplete) : (o = t.color(220, 53, 69), r = t.color(200, 200, 200), a = this.config.opacity.missing);
    const c = t.color(40, 167, 69);
    return {
      borderColor: o,
      fillColor: r,
      strokeWeight: e.isComplete ? 2 : 3,
      size: i.size || 10,
      opacity: a,
      showProgress: this.config.showProgress,
      progressColor: c
    };
  }
  /**
   * Render the base agent with definition-aware styling
   */
  renderAgentBase(t, e, i) {
    const n = t.color(
      t.red(i.fillColor),
      t.green(i.fillColor),
      t.blue(i.fillColor),
      i.opacity
    );
    t.fill(n), t.stroke(i.borderColor), t.strokeWeight(i.strokeWeight);
    const o = e.getProperty("type") || "default", r = i.size;
    switch (o) {
      case "leader":
      case "influencer":
        const a = r * 0.866;
        t.triangle(0, -a / 2, -r / 2, a / 2, r / 2, a / 2);
        break;
      case "resource":
      case "institution":
        t.rectMode(t.CENTER), t.square(0, 0, r);
        break;
      default:
        t.circle(0, 0, r);
        break;
    }
  }
  /**
   * Render progress indicator around agent
   */
  renderProgressIndicator(t, e, i) {
    if (!i.showProgress || e.isComplete)
      return;
    const n = i.size * 0.8, o = e.completeness * t.TWO_PI;
    t.push(), t.noFill(), t.stroke(i.progressColor), t.strokeWeight(2), t.arc(
      0,
      0,
      n,
      n,
      -t.HALF_PI,
      -t.HALF_PI + o
    ), t.stroke(100, 100, 100, 100), t.strokeWeight(1), t.arc(
      0,
      0,
      n,
      n,
      -t.HALF_PI + o,
      -t.HALF_PI + t.TWO_PI
    ), t.pop();
  }
  /**
   * Render indicator for missing properties
   */
  renderMissingPropertiesIndicator(t, e, i) {
    if (e.missingProperties.length === 0)
      return;
    const n = i.size * 0.6, o = e.missingProperties.length;
    t.push();
    const r = Date.now() * 5e-3, a = t.map(t.sin(r), -1, 1, 50, 150);
    t.fill(220, 53, 69, a), t.noStroke();
    for (let c = 0; c < o; c++) {
      const l = c / o * t.TWO_PI, h = t.cos(l) * n, d = t.sin(l) * n;
      t.push(), t.translate(h, d), t.triangle(0, -3, -2, 2, 2, 2), t.pop();
    }
    t.pop();
  }
  /**
   * Render animation effects for recent changes
   */
  renderAnimationEffects(t, e, i) {
    const n = this.animations.get(e);
    if (!n)
      return;
    const o = Date.now() - n, r = 1e3;
    if (o > r) {
      this.animations.delete(e);
      return;
    }
    const a = o / r, c = 1 - Math.pow(1 - a, 3), l = i.size * (1 + c * 0.5), h = (1 - c) * 100;
    t.push(), t.noFill(), t.stroke(40, 167, 69, h), t.strokeWeight(2), t.circle(0, 0, l), t.pop();
  }
  /**
   * Trigger animation for property change
   */
  triggerAnimation(t) {
    this.config.animateChanges && this.animations.set(t, Date.now());
  }
  /**
   * Get definition state for an agent
   */
  getDefinitionState(t) {
    return this.definitionStates.get(t);
  }
  /**
   * Get all tracked definition states
   */
  getAllDefinitionStates() {
    return new Map(this.definitionStates);
  }
  /**
   * Set required properties for complete definition
   */
  setRequiredProperties(t) {
    this.requiredProperties = [...t], this.definitionStates.forEach((e, i) => {
      this.definitionStates.delete(i);
    });
  }
  /**
   * Update configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t };
  }
  /**
   * Clear all tracked states
   */
  clear() {
    this.definitionStates.clear(), this.animations.clear();
  }
}
const ae = {
  linear: (s) => s,
  easeInQuad: (s) => s * s,
  easeOutQuad: (s) => s * (2 - s),
  easeInOutQuad: (s) => s < 0.5 ? 2 * s * s : -1 + (4 - 2 * s) * s,
  easeInCubic: (s) => s * s * s,
  easeOutCubic: (s) => --s * s * s + 1,
  easeInOutCubic: (s) => s < 0.5 ? 4 * s * s * s : (s - 1) * (2 * s - 2) * (2 * s - 2) + 1,
  easeInQuart: (s) => s * s * s * s,
  easeOutQuart: (s) => 1 - --s * s * s * s,
  easeInOutQuart: (s) => s < 0.5 ? 8 * s * s * s * s : 1 - 8 * --s * s * s * s,
  easeInBack: (s) => 2.70158 * s * s * s - 1.70158 * s * s,
  easeOutBack: (s) => 1 + 2.70158 * Math.pow(s - 1, 3) + 1.70158 * Math.pow(s - 1, 2),
  easeInOutBack: (s) => {
    const e = 2.5949095;
    return s < 0.5 ? Math.pow(2 * s, 2) * ((e + 1) * 2 * s - e) / 2 : (Math.pow(2 * s - 2, 2) * ((e + 1) * (s * 2 - 2) + e) + 2) / 2;
  },
  easeInBounce: (s) => 1 - ae.easeOutBounce(1 - s),
  easeOutBounce: (s) => s < 1 / 2.75 ? 7.5625 * s * s : s < 2 / 2.75 ? 7.5625 * (s -= 1.5 / 2.75) * s + 0.75 : s < 2.5 / 2.75 ? 7.5625 * (s -= 2.25 / 2.75) * s + 0.9375 : 7.5625 * (s -= 2.625 / 2.75) * s + 0.984375,
  easeInOutBounce: (s) => s < 0.5 ? ae.easeInBounce(s * 2) * 0.5 : ae.easeOutBounce(s * 2 - 1) * 0.5 + 0.5
};
class Zd {
  constructor() {
    this.animations = /* @__PURE__ */ new Map(), this.animationId = null, this.currentTime = 0, this.stats = {
      activeAnimations: 0,
      completedAnimations: 0,
      lastUpdateTime: 0,
      averageFrameTime: 0
    }, this.isRunning = !1, this.startAnimationLoop();
  }
  /**
   * Start the animation loop
   */
  startAnimationLoop() {
    if (this.isRunning)
      return;
    this.isRunning = !0, this.currentTime = performance.now();
    const t = (e) => {
      this.currentTime = e, this.update(e), this.isRunning && (this.animationId = requestAnimationFrame(t));
    };
    this.animationId = requestAnimationFrame(t);
  }
  /**
   * Stop the animation loop
   */
  stopAnimationLoop() {
    this.isRunning = !1, this.animationId && (cancelAnimationFrame(this.animationId), this.animationId = null);
  }
  /**
   * Update all active animations
   */
  update(t) {
    const e = performance.now();
    this.stats.activeAnimations = this.animations.size;
    const i = [];
    for (const [o, r] of this.animations)
      this.updateAnimation(r, t) && i.push(o);
    for (const o of i)
      this.animations.delete(o), this.stats.completedAnimations++;
    const n = performance.now() - e;
    this.stats.averageFrameTime = (this.stats.averageFrameTime + n) / 2, this.stats.lastUpdateTime = t, this.animations.size === 0 && this.isRunning && this.stopAnimationLoop();
  }
  /**
   * Update a single animation
   */
  updateAnimation(t, e) {
    const { config: i } = t;
    if (!t.hasStarted) {
      if (i.delay && e - t.startTime < i.delay)
        return !1;
      t.hasStarted = !0, t.startTime = e - (i.delay || 0);
    }
    const n = e - t.startTime, o = Math.min(n / i.duration, 1), r = i.easing(o), a = i.from + (i.to - i.from) * r;
    return i.target && typeof i.target == "object" && (i.target[i.property] = a), i.onUpdate && i.onUpdate(a), o >= 1 ? (t.isComplete = !0, i.onComplete && i.onComplete(), !0) : !1;
  }
  /**
   * Animate a property of a target object
   */
  animateProperty(t, e, i, n, o = ae.easeOutQuad, r = 0) {
    const a = t[e] || 0, c = `${t.id}_${e}_${Date.now()}`, h = {
      config: {
        target: t,
        property: e,
        from: a,
        to: i,
        duration: n,
        easing: o,
        delay: r
      },
      startTime: this.currentTime,
      currentTime: this.currentTime,
      isComplete: !1,
      hasStarted: r === 0
    };
    return this.animations.set(c, h), this.isRunning || this.startAnimationLoop(), c;
  }
  /**
   * Animate agent position smoothly
   */
  animateAgentPosition(t, e, i, n, o, r, a = ae.easeOutQuad, c, l) {
    const h = { id: t, x: e, y: i }, d = [], u = this.animateProperty(
      h,
      "x",
      n,
      r,
      a
    );
    d.push(u);
    const f = this.animateProperty(
      h,
      "y",
      o,
      r,
      a
    );
    if (d.push(f), c) {
      const g = this.animations.get(u), p = this.animations.get(f);
      g && p && (g.config.onUpdate = c ? () => c(h.x, h.y) : void 0, p.config.onComplete = l || void 0);
    }
    return d;
  }
  /**
   * Animate agent property with visual feedback
   */
  animateAgentProperty(t, e, i, n, o, r = ae.easeOutQuad, a, c) {
    const h = {
      target: { id: t, [e]: i },
      property: e,
      from: i,
      to: n,
      duration: o,
      easing: r,
      onUpdate: a || void 0,
      onComplete: c || void 0
    }, d = `${t}_${e}_${Date.now()}`, u = {
      config: h,
      startTime: this.currentTime,
      currentTime: this.currentTime,
      isComplete: !1,
      hasStarted: !0
    };
    return this.animations.set(d, u), this.isRunning || this.startAnimationLoop(), d;
  }
  /**
   * Create animation sequence
   */
  sequence(t) {
    const e = `sequence_${Date.now()}`;
    let i = 0;
    const n = () => {
      if (i < t.length) {
        const o = t[i]?.();
        if (i++, o) {
          const r = () => {
            this.animations.has(o) ? setTimeout(r, 16) : n();
          };
          r();
        }
      }
    };
    return n(), e;
  }
  /**
   * Create parallel animations
   */
  parallel(t) {
    return t.map((e) => e());
  }
  /**
   * Stop animation by ID
   */
  stopAnimation(t) {
    return this.animations.delete(t);
  }
  /**
   * Stop all animations for a target
   */
  stopAnimationsForTarget(t) {
    let e = 0;
    for (const [i, n] of this.animations)
      n.config.target.id === t && (this.animations.delete(i), e++);
    return e;
  }
  /**
   * Check if animation is running
   */
  isAnimationRunning(t) {
    return this.animations.has(t);
  }
  /**
   * Get animation progress (0-1)
   */
  getAnimationProgress(t) {
    const e = this.animations.get(t);
    if (!e)
      return 0;
    const i = this.currentTime - e.startTime;
    return Math.min(i / e.config.duration, 1);
  }
  /**
   * Get performance statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Clear all animations
   */
  clear() {
    this.animations.clear(), this.stopAnimationLoop();
  }
  /**
   * Destroy the animation engine
   */
  destroy() {
    this.clear(), this.stopAnimationLoop();
  }
}
const go = (s, t) => ({ x: s, y: t });
class tu {
  constructor(t = {}) {
    this.trails = /* @__PURE__ */ new Map(), this.currentTime = 0, this.stats = {
      totalTrails: 0,
      visibleTrails: 0,
      totalPoints: 0,
      averageTrailLength: 0,
      lastUpdateTime: 0
    }, this.colorCache = /* @__PURE__ */ new Map(), this.p5Instance = null, this.config = {
      maxLength: 50,
      fadeSpeed: 0.98,
      colorProperty: "autonomy",
      showStateChanges: !0,
      showDirectionArrows: !1,
      lineWidth: 2,
      minAlpha: 20,
      maxAlpha: 200,
      smoothingFactor: 0.3,
      cullDistance: 5,
      // Minimum distance between trail points
      ...t
    };
  }
  /**
   * Set p5 instance for color creation
   */
  setP5Instance(t) {
    this.p5Instance = t, this.colorCache.clear();
  }
  /**
   * Update trails for all agents
   */
  update(t, e) {
    this.currentTime = e;
    for (const [i, n] of t)
      this.updateAgentTrail(i, n);
    for (const i of this.trails.keys())
      t.has(i) || this.trails.delete(i);
    this.updateStats();
  }
  /**
   * Update trail for a specific agent
   */
  updateAgentTrail(t, e) {
    const i = e.position;
    if (!i)
      return;
    let n = this.trails.get(t);
    n || (n = this.createNewTrail(t, e), this.trails.set(t, n)), this.shouldAddTrailPoint(n, i, e) && this.addTrailPoint(n, i, e), this.updateTrailProperties(n, e), this.cullTrailPoints(n);
  }
  /**
   * Create new trail for agent
   */
  createNewTrail(t, e) {
    const i = e.position;
    return {
      agentId: t,
      points: i ? [this.createTrailPoint(i, e)] : [],
      lastPosition: i,
      lastStateSnapshot: this.captureAgentState(e),
      color: null,
      isVisible: !0,
      needsUpdate: !0
    };
  }
  /**
   * Check if a new trail point should be added
   */
  shouldAddTrailPoint(t, e, i) {
    if (!t.lastPosition)
      return !0;
    const n = this.calculateDistance(t.lastPosition, e);
    return n < this.config.cullDistance ? !1 : this.config.showStateChanges && this.hasStateChanged(t, i) ? !0 : n >= this.config.cullDistance;
  }
  /**
   * Add new trail point
   */
  addTrailPoint(t, e, i) {
    const n = this.captureAgentState(i), o = this.hasStateChanged(t, i), r = {
      position: go(e.x, e.y),
      timestamp: this.currentTime,
      agentState: n,
      isStateChange: o,
      stateChangeType: o ? this.getStateChangeType(t.lastStateSnapshot, n) : void 0
    };
    t.points.push(r), t.lastPosition = e, t.lastStateSnapshot = n, t.needsUpdate = !0;
  }
  /**
   * Create trail point from position and agent
   */
  createTrailPoint(t, e) {
    return {
      position: go(t.x, t.y),
      timestamp: this.currentTime,
      agentState: this.captureAgentState(e),
      isStateChange: !1
    };
  }
  /**
   * Capture agent state snapshot
   */
  captureAgentState(t) {
    const e = {};
    return this.config.colorProperty && (e[this.config.colorProperty] = t.getProperty(
      this.config.colorProperty
    )), e.type = t.getProperty("type"), e.energy = t.getProperty("energy"), e.autonomy = t.getProperty("autonomy"), e;
  }
  /**
   * Check if agent state has changed significantly
   */
  hasStateChanged(t, e) {
    const i = this.captureAgentState(e), n = t.lastStateSnapshot;
    for (const o in i)
      if (Math.abs((i[o] || 0) - (n[o] || 0)) > 10)
        return !0;
    return !1;
  }
  /**
   * Get state change type for visualization
   */
  getStateChangeType(t, e) {
    const i = (e.autonomy || 0) - (t.autonomy || 0), n = (e.energy || 0) - (t.energy || 0);
    return i > 10 ? "autonomy_gain" : i < -10 ? "autonomy_loss" : n > 10 ? "energy_gain" : n < -10 ? "energy_loss" : "unknown";
  }
  /**
   * Update trail visual properties
   */
  updateTrailProperties(t, e) {
    if (this.p5Instance) {
      if (this.config.colorProperty) {
        const i = e.getProperty(this.config.colorProperty);
        t.color = this.getColorForValue(i);
      }
      t.isVisible = this.isTrailVisible(t);
    }
  }
  /**
   * Get color for property value
   */
  getColorForValue(t) {
    if (!this.p5Instance)
      return { toString: () => "#649AFF" };
    const e = Math.max(0, Math.min(100, t || 0)), i = `color_${Math.floor(e / 5) * 5}`;
    if (this.colorCache.has(i))
      return this.colorCache.get(i);
    let n;
    return e < 20 ? n = this.p5Instance.color(220, 53, 69) : e < 40 ? n = this.p5Instance.color(255, 165, 0) : e < 60 ? n = this.p5Instance.color(255, 235, 59) : e < 80 ? n = this.p5Instance.color(13, 110, 253) : n = this.p5Instance.color(40, 167, 69), this.colorCache.set(i, n), n;
  }
  /**
   * Check if trail is visible (basic implementation)
   */
  isTrailVisible(t) {
    return t.points.length > 0;
  }
  /**
   * Remove old trail points
   */
  cullTrailPoints(t) {
    t.points.length > this.config.maxLength && (t.points = t.points.slice(-this.config.maxLength), t.needsUpdate = !0);
    const e = 3e4, i = this.currentTime - e, n = t.points.length;
    t.points = t.points.filter((o) => o.timestamp > i), t.points.length !== n && (t.needsUpdate = !0);
  }
  /**
   * Render all trails
   */
  render(t) {
    this.p5Instance || (this.p5Instance = t), t.push();
    for (const e of this.trails.values())
      e.isVisible && e.points.length > 1 && this.renderTrail(t, e);
    t.pop();
  }
  /**
   * Render individual trail
   */
  renderTrail(t, e) {
    const i = e.points;
    if (!(i.length < 2)) {
      t.push();
      for (let n = 0; n < i.length - 1; n++) {
        const o = i[n], r = i[n + 1];
        if (!o || !r)
          continue;
        const a = (this.currentTime - o.timestamp) / 1e4, c = Math.max(
          this.config.minAlpha,
          this.config.maxAlpha * (1 - a)
        ), l = this.getTrailStyle(e, o, c);
        t.stroke(l.strokeColor), t.strokeWeight(l.strokeWeight), l.isDashed && l.dashPattern ? this.drawDashedLine(
          t,
          o.position,
          r.position,
          l.dashPattern
        ) : t.line(
          o.position.x,
          o.position.y,
          r.position.x,
          r.position.y
        );
      }
      this.config.showStateChanges && this.renderStateChangeIndicators(t, e), this.config.showDirectionArrows && this.renderDirectionArrows(t, e), t.pop();
    }
  }
  /**
   * Get trail style for segment
   */
  getTrailStyle(t, e, i) {
    const n = t.color || this.p5Instance?.color(100, 150, 255);
    return !this.p5Instance || !n ? {
      strokeColor: { toString: () => "#649AFF" },
      strokeWeight: Math.max(0.5, this.config.lineWidth / 1),
      alpha: i,
      isDashed: !1
    } : {
      strokeColor: this.p5Instance.color(
        this.p5Instance.red(n),
        this.p5Instance.green(n),
        this.p5Instance.blue(n),
        i
      ),
      strokeWeight: this.config.lineWidth,
      alpha: i,
      isDashed: e.isStateChange || !1,
      dashPattern: e.isStateChange ? [5, 3] : void 0
    };
  }
  /**
   * Draw dashed line
   */
  drawDashedLine(t, e, i, n) {
    const o = i.x - e.x, r = i.y - e.y, a = Math.sqrt(o * o + r * r);
    if (a === 0)
      return;
    const c = o / a, l = r / a;
    let h = 0, d = 0, u = !0;
    for (; h < a; ) {
      const f = Math.min(
        n[d] || 1,
        a - h
      ), g = e.x + c * (h + f), p = e.y + l * (h + f);
      u && t.line(
        e.x + c * h,
        e.y + l * h,
        g,
        p
      ), h += f, d = (d + 1) % n.length, u = !u;
    }
  }
  /**
   * Render state change indicators
   */
  renderStateChangeIndicators(t, e) {
    t.push();
    for (const i of e.points)
      if (i.isStateChange) {
        const n = this.getStateChangeColor(i.stateChangeType);
        t.fill(n), t.noStroke(), t.circle(i.position.x, i.position.y, 6);
      }
    t.pop();
  }
  /**
   * Get color for state change type
   */
  getStateChangeColor(t) {
    if (!this.p5Instance)
      return { toString: () => "#FFFFFF" };
    switch (t) {
      case "autonomy_gain":
        return this.p5Instance.color(40, 167, 69);
      case "autonomy_loss":
        return this.p5Instance.color(220, 53, 69);
      case "energy_gain":
        return this.p5Instance.color(255, 235, 59);
      case "energy_loss":
        return this.p5Instance.color(255, 165, 0);
      default:
        return this.p5Instance.color(100, 100, 100);
    }
  }
  /**
   * Render direction arrows
   */
  renderDirectionArrows(t, e) {
    const i = e.points;
    if (!(i.length < 3)) {
      t.push(), t.fill(e.color || t.color(100, 150, 255)), t.noStroke();
      for (let n = 2; n < i.length; n += 5) {
        const o = i[n - 1], r = i[n];
        o && r && this.drawArrow(t, o.position, r.position, 4);
      }
      t.pop();
    }
  }
  /**
   * Draw arrow pointing from start to end
   */
  drawArrow(t, e, i, n) {
    const o = i.x - e.x, r = i.y - e.y, a = Math.atan2(r, o), c = e.x + o * 0.7, l = e.y + r * 0.7;
    t.push(), t.translate(c, l), t.rotate(a), t.triangle(0, 0, -n, -n / 2, -n, n / 2), t.pop();
  }
  /**
   * Calculate distance between two positions
   */
  calculateDistance(t, e) {
    const i = e.x - t.x, n = e.y - t.y;
    return Math.sqrt(i * i + n * n);
  }
  /**
   * Update performance statistics
   */
  updateStats() {
    this.stats.totalTrails = this.trails.size, this.stats.visibleTrails = Array.from(this.trails.values()).filter(
      (t) => t.isVisible
    ).length, this.stats.totalPoints = Array.from(this.trails.values()).reduce(
      (t, e) => t + e.points.length,
      0
    ), this.stats.averageTrailLength = this.stats.totalTrails > 0 ? this.stats.totalPoints / this.stats.totalTrails : 0, this.stats.lastUpdateTime = this.currentTime;
  }
  /**
   * Get trail for specific agent
   */
  getTrail(t) {
    return this.trails.get(t);
  }
  /**
   * Clear trail for specific agent
   */
  clearTrail(t) {
    return this.trails.delete(t);
  }
  /**
   * Clear all trails
   */
  clearAllTrails() {
    this.trails.clear();
  }
  /**
   * Update configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t };
    for (const e of this.trails.values())
      e.needsUpdate = !0;
  }
  /**
   * Get configuration
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * Get performance statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Export trail data for analysis
   */
  exportTrailData() {
    const t = {};
    for (const [e, i] of this.trails)
      t[e] = [...i.points];
    return t;
  }
  /**
   * Destroy the trail system
   */
  destroy() {
    this.trails.clear(), this.colorCache.clear(), this.p5Instance = null;
  }
}
class eu {
  constructor() {
    this.configs = /* @__PURE__ */ new Map(), this.heatMaps = /* @__PURE__ */ new Map(), this.activeLayers = /* @__PURE__ */ new Set(), this.colorGradients = /* @__PURE__ */ new Map(), this.p5Instance = null, this.graphicsBuffer = null, this.currentTime = 0, this.stats = {
      totalCells: 0,
      activeCells: 0,
      updateTime: 0,
      renderTime: 0,
      lastUpdate: 0
    }, this.defaultBounds = {
      minX: -400,
      maxX: 400,
      minY: -300,
      maxY: 300
    }, this.initializeDefaultConfigs();
  }
  /**
   * Initialize default configurations
   */
  initializeDefaultConfigs() {
    this.configs.set("density", {
      cellSize: 20,
      smoothing: 0.8,
      intensity: 1,
      radius: 30,
      colorScheme: "thermal",
      updateInterval: 100,
      maxValue: 10,
      minValue: 0,
      threshold: 0.1,
      blur: !0,
      blurRadius: 2
    }), this.configs.set("autonomy", {
      cellSize: 25,
      smoothing: 0.7,
      intensity: 0.8,
      radius: 35,
      colorScheme: "viridis",
      updateInterval: 150,
      maxValue: 100,
      minValue: 0,
      threshold: 5,
      blur: !0,
      blurRadius: 3
    }), this.configs.set("resources", {
      cellSize: 30,
      smoothing: 0.6,
      intensity: 0.9,
      radius: 40,
      colorScheme: "warm",
      updateInterval: 200,
      maxValue: 100,
      minValue: 0,
      threshold: 2,
      blur: !0,
      blurRadius: 2
    }), this.configs.set("energy", {
      cellSize: 20,
      smoothing: 0.9,
      intensity: 0.7,
      radius: 25,
      colorScheme: "plasma",
      updateInterval: 80,
      maxValue: 100,
      minValue: 0,
      threshold: 1,
      blur: !1,
      blurRadius: 0
    });
  }
  /**
   * Set p5 instance and initialize graphics
   */
  setP5Instance(t) {
    this.p5Instance = t, this.initializeColorGradients(), this.createGraphicsBuffer();
  }
  /**
   * Initialize color gradients with p5 instance
   */
  initializeColorGradients() {
    if (!this.p5Instance)
      return;
    const t = this.p5Instance;
    this.colorGradients.set("thermal", [
      { position: 0, color: t.color(0, 0, 0, 0) },
      { position: 0.25, color: t.color(128, 0, 0, 100) },
      { position: 0.5, color: t.color(255, 0, 0, 150) },
      { position: 0.75, color: t.color(255, 255, 0, 200) },
      { position: 1, color: t.color(255, 255, 255, 255) }
    ]), this.colorGradients.set("viridis", [
      { position: 0, color: t.color(68, 1, 84, 0) },
      { position: 0.25, color: t.color(59, 82, 139, 100) },
      { position: 0.5, color: t.color(33, 145, 140, 150) },
      { position: 0.75, color: t.color(94, 201, 98, 200) },
      { position: 1, color: t.color(253, 231, 37, 255) }
    ]), this.colorGradients.set("plasma", [
      { position: 0, color: t.color(13, 8, 135, 0) },
      { position: 0.25, color: t.color(126, 3, 168, 100) },
      { position: 0.5, color: t.color(203, 71, 119, 150) },
      { position: 0.75, color: t.color(248, 149, 64, 200) },
      { position: 1, color: t.color(240, 249, 33, 255) }
    ]), this.colorGradients.set("cool", [
      { position: 0, color: t.color(0, 0, 255, 0) },
      { position: 0.5, color: t.color(0, 255, 255, 150) },
      { position: 1, color: t.color(255, 255, 255, 255) }
    ]), this.colorGradients.set("warm", [
      { position: 0, color: t.color(255, 0, 0, 0) },
      { position: 0.5, color: t.color(255, 165, 0, 150) },
      { position: 1, color: t.color(255, 255, 0, 255) }
    ]);
  }
  /**
   * Create graphics buffer for performance
   */
  createGraphicsBuffer() {
    if (!this.p5Instance)
      return;
    const t = Math.abs(
      this.defaultBounds.maxX - this.defaultBounds.minX
    ), e = Math.abs(
      this.defaultBounds.maxY - this.defaultBounds.minY
    );
    this.graphicsBuffer = this.p5Instance.createGraphics(
      t,
      e
    );
  }
  /**
   * Update all active heat maps
   */
  update(t, e) {
    this.currentTime = e;
    const i = performance.now();
    for (const n of this.activeLayers)
      this.updateHeatMapLayer(n, t);
    this.stats.updateTime = performance.now() - i, this.stats.lastUpdate = e;
  }
  /**
   * Update specific heat map layer
   */
  updateHeatMapLayer(t, e) {
    const i = this.configs.get(t);
    if (!i)
      return;
    let n = this.heatMaps.get(t);
    if (!(n && this.currentTime - n.lastUpdate < i.updateInterval)) {
      switch (n || (n = this.initializeHeatMap(i), this.heatMaps.set(t, n)), this.clearHeatMap(n), t) {
        case "density":
          this.updateDensityHeatMap(n, e, i);
          break;
        case "autonomy":
          this.updatePropertyHeatMap(n, e, i, "autonomy");
          break;
        case "resources":
          this.updatePropertyHeatMap(n, e, i, "resources");
          break;
        case "energy":
          this.updatePropertyHeatMap(n, e, i, "energy");
          break;
      }
      i.smoothing > 0 && this.applySmoothing(n, i.smoothing), i.blur && this.applyBlur(n, i.blurRadius), n.lastUpdate = this.currentTime;
    }
  }
  /**
   * Initialize heat map data structure
   */
  initializeHeatMap(t) {
    const e = this.defaultBounds, i = Math.ceil((e.maxX - e.minX) / t.cellSize), n = Math.ceil((e.maxY - e.minY) / t.cellSize), o = [];
    for (let r = 0; r < i; r++) {
      o[r] = [];
      for (let a = 0; a < n; a++)
        o[r][a] = {
          value: 0,
          density: 0,
          propertySum: 0,
          agentCount: 0,
          lastUpdate: 0
        };
    }
    return {
      width: i,
      height: n,
      cellSize: t.cellSize,
      cells: o,
      bounds: e,
      lastUpdate: 0
    };
  }
  /**
   * Clear heat map values
   */
  clearHeatMap(t) {
    for (let e = 0; e < t.width; e++)
      for (let i = 0; i < t.height; i++) {
        const n = t.cells[e][i];
        n.value = 0, n.density = 0, n.propertySum = 0, n.agentCount = 0;
      }
  }
  /**
   * Update density heat map
   */
  updateDensityHeatMap(t, e, i) {
    for (const n of e.values()) {
      const o = n.getPosition();
      o && this.addAgentInfluence(
        t,
        o,
        1,
        i.radius,
        i.intensity
      );
    }
  }
  /**
   * Update property-based heat map
   */
  updatePropertyHeatMap(t, e, i, n) {
    for (const o of e.values()) {
      const r = o.getPosition();
      if (!r)
        continue;
      const a = o.getProperty(n) || 0;
      this.addAgentInfluence(
        t,
        r,
        a,
        i.radius,
        i.intensity
      );
    }
  }
  /**
   * Add agent influence to heat map
   */
  addAgentInfluence(t, e, i, n, o) {
    const r = Math.floor(
      (e.x - t.bounds.minX) / t.cellSize
    ), a = Math.floor(
      (e.y - t.bounds.minY) / t.cellSize
    ), c = Math.ceil(n / t.cellSize);
    for (let l = -c; l <= c; l++)
      for (let h = -c; h <= c; h++) {
        const d = r + l, u = a + h;
        if (d < 0 || d >= t.width || u < 0 || u >= t.height)
          continue;
        const f = Math.sqrt(l * l + h * h) * t.cellSize;
        if (f > n)
          continue;
        const g = Math.exp(
          -(f * f) / (2 * n * n)
        ), p = i * g * o, m = t.cells[d][u];
        m.value += p, m.density += g, m.propertySum += i * g, m.agentCount++;
      }
  }
  /**
   * Apply smoothing to heat map
   */
  applySmoothing(t, e) {
    const i = [];
    for (let n = 0; n < t.width; n++) {
      i[n] = [];
      for (let o = 0; o < t.height; o++)
        i[n][o] = { ...t.cells[n][o] };
    }
    for (let n = 1; n < t.width - 1; n++)
      for (let o = 1; o < t.height - 1; o++) {
        let r = 0, a = 0;
        for (let u = -1; u <= 1; u++)
          for (let f = -1; f <= 1; f++) {
            const g = n + u, p = o + f;
            if (g >= 0 && g < t.width && p >= 0 && p < t.height) {
              const m = t.cells[g]?.[p];
              m && (r += m.value, a++);
            }
          }
        const c = a > 0 ? r / a : 0, h = t.cells[n]?.[o]?.value || 0, d = i[n]?.[o];
        d && (d.value = h + (c - h) * e);
      }
    t.cells = i;
  }
  /**
   * Apply blur to heat map
   */
  applyBlur(t, e) {
    if (e <= 0)
      return;
    const i = [];
    for (let n = 0; n < t.width; n++) {
      i[n] = [];
      for (let o = 0; o < t.height; o++) {
        const r = t.cells[n][o];
        i[n][o] = { ...r };
      }
    }
    for (let n = 0; n < t.width; n++)
      for (let o = 0; o < t.height; o++) {
        let r = 0, a = 0;
        for (let l = -e; l <= e; l++)
          for (let h = -e; h <= e; h++) {
            const d = n + l, u = o + h;
            if (d >= 0 && d < t.width && u >= 0 && u < t.height) {
              const f = t.cells[d]?.[u];
              f && (r += f.value, a++);
            }
          }
        const c = i[n][o];
        c.value = a > 0 ? r / a : 0;
      }
    t.cells = i;
  }
  /**
   * Render all active heat maps
   */
  render(t) {
    this.p5Instance || (this.p5Instance = t, this.initializeColorGradients());
    const e = performance.now();
    t.push();
    for (const i of this.activeLayers) {
      const n = this.heatMaps.get(i), o = this.configs.get(i);
      n && o && this.renderHeatMapLayer(t, n, o);
    }
    t.pop(), this.stats.renderTime = performance.now() - e;
  }
  /**
   * Render specific heat map layer
   */
  renderHeatMapLayer(t, e, i) {
    const n = this.colorGradients.get(i.colorScheme);
    if (!n)
      return;
    t.push(), t.noStroke();
    let o = 0;
    for (let r = 0; r < e.width; r++)
      for (let a = 0; a < e.height; a++) {
        const c = e.cells[r][a];
        if (c.value < i.threshold)
          continue;
        const l = Math.min(
          1,
          Math.max(
            0,
            (c.value - i.minValue) / (i.maxValue - i.minValue)
          )
        ), h = this.getColorFromGradient(n, l);
        t.fill(h);
        const d = e.bounds.minX + r * e.cellSize, u = e.bounds.minY + a * e.cellSize;
        t.rect(d, u, e.cellSize, e.cellSize), o++;
      }
    t.pop(), this.stats.activeCells = o, this.stats.totalCells = e.width * e.height;
  }
  /**
   * Get color from gradient at position
   */
  getColorFromGradient(t, e) {
    if (!this.p5Instance)
      return { toString: () => "#000000" };
    e = Math.max(0, Math.min(1, e));
    let i = t[0], n = t[t.length - 1];
    for (let d = 0; d < t.length - 1; d++) {
      const u = t[d], f = t[d + 1];
      if (e >= u.position && e <= f.position) {
        i = u, n = f;
        break;
      }
    }
    const o = n.position - i.position, r = o === 0 ? 0 : (e - i.position) / o, a = this.p5Instance.red(i.color) + r * (this.p5Instance.red(n.color) - this.p5Instance.red(i.color)), c = this.p5Instance.green(i.color) + r * (this.p5Instance.green(n.color) - this.p5Instance.green(i.color)), l = this.p5Instance.blue(i.color) + r * (this.p5Instance.blue(n.color) - this.p5Instance.blue(i.color)), h = this.p5Instance.alpha(i.color) + r * (this.p5Instance.alpha(n.color) - this.p5Instance.alpha(i.color));
    return this.p5Instance.color(a, c, l, h);
  }
  /**
   * Enable heat map layer
   */
  enableLayer(t) {
    this.activeLayers.add(t);
  }
  /**
   * Disable heat map layer
   */
  disableLayer(t) {
    this.activeLayers.delete(t);
  }
  /**
   * Toggle heat map layer
   */
  toggleLayer(t) {
    return this.activeLayers.has(t) ? (this.disableLayer(t), !1) : (this.enableLayer(t), !0);
  }
  /**
   * Check if layer is active
   */
  isLayerActive(t) {
    return this.activeLayers.has(t);
  }
  /**
   * Get active layers
   */
  getActiveLayers() {
    return Array.from(this.activeLayers);
  }
  /**
   * Update layer configuration
   */
  updateLayerConfig(t, e) {
    const i = this.configs.get(t);
    i && this.configs.set(t, { ...i, ...e });
  }
  /**
   * Get layer configuration
   */
  getLayerConfig(t) {
    return this.configs.get(t);
  }
  /**
   * Set heat map bounds
   */
  setBounds(t) {
    this.defaultBounds = t, this.heatMaps.clear();
  }
  /**
   * Get performance statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Export heat map data
   */
  exportHeatMapData(t) {
    const e = this.heatMaps.get(t);
    if (!e)
      return null;
    const i = [];
    for (let n = 0; n < e.width; n++) {
      i[n] = [];
      for (let o = 0; o < e.height; o++)
        i[n][o] = e.cells[n][o].value;
    }
    return i;
  }
  /**
   * Clear all heat maps
   */
  clear() {
    this.heatMaps.clear(), this.activeLayers.clear();
  }
  /**
   * Destroy the heat map system
   */
  destroy() {
    this.clear(), this.colorGradients.clear(), this.graphicsBuffer && (this.graphicsBuffer.remove(), this.graphicsBuffer = null), this.p5Instance = null;
  }
}
const ne = (s, t) => ({ x: s, y: t });
class iu {
  constructor() {
    this.effects = /* @__PURE__ */ new Map(), this.defaultConfigs = /* @__PURE__ */ new Map(), this.p5Instance = null, this.currentTime = 0, this.stats = {
      activeEffects: 0,
      totalParticles: 0,
      aliveParticles: 0,
      updateTime: 0,
      renderTime: 0
    }, this.particlePool = [], this.poolSize = 1e3, this.effectQueue = [], this.initializeDefaultConfigs(), this.initializeParticlePool();
  }
  /**
   * Initialize default configurations for effect types
   */
  initializeDefaultConfigs() {
    this.defaultConfigs.set("interaction", {
      type: "interaction",
      count: 8,
      lifetime: 1e3,
      size: 3,
      speed: 2,
      spread: 360,
      gravity: 0,
      color: "#4CAF50",
      fadeOut: !0,
      fadeIn: !1,
      bounce: !1,
      trail: !1
    }), this.defaultConfigs.set("network_formation", {
      type: "network_formation",
      count: 12,
      lifetime: 2e3,
      size: 4,
      speed: 1.5,
      spread: 180,
      gravity: 0,
      color: "#2196F3",
      fadeOut: !0,
      fadeIn: !0,
      bounce: !1,
      trail: !0
    }), this.defaultConfigs.set("state_change", {
      type: "state_change",
      count: 15,
      lifetime: 1500,
      size: 5,
      speed: 3,
      spread: 360,
      gravity: -0.1,
      color: "#FF9800",
      fadeOut: !0,
      fadeIn: !0,
      bounce: !1,
      trail: !1
    }), this.defaultConfigs.set("movement", {
      type: "movement",
      count: 6,
      lifetime: 800,
      size: 2,
      speed: 1,
      spread: 120,
      gravity: 0,
      color: "#9C27B0",
      fadeOut: !0,
      fadeIn: !1,
      bounce: !1,
      trail: !0
    }), this.defaultConfigs.set("celebration", {
      type: "celebration",
      count: 20,
      lifetime: 3e3,
      size: 6,
      speed: 4,
      spread: 360,
      gravity: 0.2,
      color: "#FFD700",
      fadeOut: !0,
      fadeIn: !1,
      bounce: !0,
      trail: !1
    }), this.defaultConfigs.set("warning", {
      type: "warning",
      count: 10,
      lifetime: 1200,
      size: 4,
      speed: 2.5,
      spread: 360,
      gravity: 0,
      color: "#F44336",
      fadeOut: !0,
      fadeIn: !0,
      bounce: !1,
      trail: !1
    }), this.defaultConfigs.set("resource_transfer", {
      type: "resource_transfer",
      count: 8,
      lifetime: 2500,
      size: 3,
      speed: 1.5,
      spread: 60,
      gravity: 0,
      color: "#4CAF50",
      fadeOut: !0,
      fadeIn: !0,
      bounce: !1,
      trail: !0
    }), this.defaultConfigs.set("explosion", {
      type: "explosion",
      count: 25,
      lifetime: 2e3,
      size: 8,
      speed: 5,
      spread: 360,
      gravity: 0.3,
      color: "#FF5722",
      fadeOut: !0,
      fadeIn: !1,
      bounce: !0,
      trail: !1
    }), this.defaultConfigs.set("sparkle", {
      type: "sparkle",
      count: 12,
      lifetime: 1800,
      size: 2,
      speed: 0.5,
      spread: 360,
      gravity: 0,
      color: "#FFEB3B",
      fadeOut: !0,
      fadeIn: !0,
      bounce: !1,
      trail: !1
    });
  }
  /**
   * Initialize particle pool for performance
   */
  initializeParticlePool() {
    for (let t = 0; t < this.poolSize; t++)
      this.particlePool.push(this.createEmptyParticle());
  }
  /**
   * Create empty particle for pool
   */
  createEmptyParticle() {
    return {
      id: "",
      type: "custom",
      position: ne(0, 0),
      velocity: { x: 0, y: 0 },
      acceleration: { x: 0, y: 0 },
      size: 0,
      maxSize: 0,
      color: null,
      alpha: 0,
      maxAlpha: 255,
      age: 0,
      lifetime: 0,
      isDead: !0,
      properties: {},
      trail: []
    };
  }
  /**
   * Set p5 instance for rendering
   */
  setP5Instance(t) {
    this.p5Instance = t, this.initializeColors();
  }
  /**
   * Initialize colors with p5 instance
   */
  initializeColors() {
    if (this.p5Instance)
      for (const [t, e] of this.defaultConfigs)
        typeof e.color == "string" && (e.color = this.p5Instance.color(e.color));
  }
  /**
   * Update all particle effects
   */
  update(t) {
    this.currentTime += t;
    const e = performance.now();
    this.processEffectQueue();
    const i = [];
    let n = 0, o = 0;
    for (const [r, a] of this.effects)
      this.updateEffect(a, t) && i.push(r), n += a.particles.length, o += a.particles.filter((c) => !c.isDead).length;
    for (const r of i) {
      const a = this.effects.get(r);
      a?.onComplete && a.onComplete(), this.effects.delete(r);
    }
    this.stats.activeEffects = this.effects.size, this.stats.totalParticles = n, this.stats.aliveParticles = o, this.stats.updateTime = performance.now() - e;
  }
  /**
   * Process queued effects
   */
  processEffectQueue() {
    for (const t of this.effectQueue)
      this.createEffectFromTrigger(t);
    this.effectQueue = [];
  }
  /**
   * Create effect from trigger
   */
  createEffectFromTrigger(t) {
    const e = this.defaultConfigs.get(t.type);
    if (!e)
      return;
    const i = { ...e, ...t.config };
    this.createEffect(t.type, t.position, i, t.data);
  }
  /**
   * Update single effect
   */
  updateEffect(t, e) {
    let i = 0;
    for (const o of t.particles)
      o.isDead || (this.updateParticle(o, e), o.isDead || i++);
    const n = this.currentTime - t.startTime;
    return t.isComplete = i === 0 && n > t.duration, t.isComplete;
  }
  /**
   * Update single particle
   */
  updateParticle(t, e) {
    if (t.age += e, t.age >= t.lifetime) {
      this.killParticle(t);
      return;
    }
    t.velocity.x += t.acceleration.x * e, t.velocity.y += t.acceleration.y * e, t.position.x += t.velocity.x * e, t.position.y += t.velocity.y * e;
    const i = t.age / t.lifetime;
    t.size = t.maxSize * this.getLifetimeMultiplier(i, "size"), t.alpha = t.maxAlpha * this.getLifetimeMultiplier(i, "alpha"), t.trail.length > 0 && (t.trail.push(
      ne(t.position.x, t.position.y)
    ), t.trail.length > 10 && t.trail.shift()), t.properties.bounce && this.applyBounce(t);
  }
  /**
   * Get lifetime multiplier for property animation
   */
  getLifetimeMultiplier(t, e) {
    switch (e) {
      case "size":
        return Math.sin(t * Math.PI);
      case "alpha":
        return 1 - t;
      default:
        return 1;
    }
  }
  /**
   * Apply bounce physics
   */
  applyBounce(t) {
    const e = this.getBounds();
    (t.position.x < e.minX || t.position.x > e.maxX) && (t.velocity.x *= -0.8, t.position.x = Math.max(
      e.minX,
      Math.min(e.maxX, t.position.x)
    )), (t.position.y < e.minY || t.position.y > e.maxY) && (t.velocity.y *= -0.8, t.position.y = Math.max(
      e.minY,
      Math.min(e.maxY, t.position.y)
    ));
  }
  /**
   * Get bounds for particle physics
   */
  getBounds() {
    return {
      minX: -400,
      maxX: 400,
      minY: -300,
      maxY: 300
    };
  }
  /**
   * Kill particle and return to pool
   */
  killParticle(t) {
    t.isDead = !0, this.particlePool.length < this.poolSize && (this.resetParticle(t), this.particlePool.push(t));
  }
  /**
   * Reset particle for pool reuse
   */
  resetParticle(t) {
    t.id = "", t.age = 0, t.isDead = !0, t.position = ne(0, 0), t.velocity = { x: 0, y: 0 }, t.acceleration = { x: 0, y: 0 }, t.trail = [], t.properties = {};
  }
  /**
   * Get particle from pool or create new one
   */
  getParticle() {
    const t = this.particlePool.pop() || this.createEmptyParticle();
    return t.isDead = !1, t;
  }
  /**
   * Create particle effect
   */
  createEffect(t, e, i, n) {
    const o = this.defaultConfigs.get(t);
    if (!o)
      return "";
    const r = { ...o, ...i }, a = `${t}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, c = {
      id: a,
      type: t,
      position: { ...e },
      particles: [],
      config: r,
      startTime: this.currentTime,
      duration: r.lifetime * 1.5,
      isComplete: !1
    };
    for (let l = 0; l < r.count; l++) {
      const h = this.createParticle(c, l, n);
      c.particles.push(h);
    }
    return this.effects.set(a, c), a;
  }
  /**
   * Create individual particle
   */
  createParticle(t, e, i) {
    const n = this.getParticle(), o = t.config;
    n.id = `${t.id}_${e}`, n.type = t.type, n.position = ne(t.position.x, t.position.y), n.lifetime = o.lifetime + (Math.random() - 0.5) * o.lifetime * 0.3, n.age = 0, n.maxSize = o.size + (Math.random() - 0.5) * o.size * 0.5, n.size = o.fadeIn ? 0 : n.maxSize, n.maxAlpha = 255, n.alpha = o.fadeIn ? 0 : 255, n.isDead = !1, this.p5Instance && (typeof o.color == "string" ? n.color = this.p5Instance.color(o.color) : n.color = o.color);
    const a = (o.spread / o.count * e - o.spread / 2) * Math.PI / 180, c = o.speed + (Math.random() - 0.5) * o.speed * 0.5;
    return n.velocity = {
      x: Math.cos(a) * c,
      y: Math.sin(a) * c
    }, n.acceleration = {
      x: 0,
      y: o.gravity
    }, n.properties = {
      bounce: o.bounce,
      trail: o.trail,
      fadeOut: o.fadeOut,
      fadeIn: o.fadeIn,
      ...i
    }, o.trail && (n.trail = [
      ne(n.position.x, n.position.y)
    ]), n;
  }
  /**
   * Queue effect for next update
   */
  queueEffect(t) {
    this.effectQueue.push(t);
  }
  /**
   * Create interaction effect
   */
  createInteractionEffect(t, e = "default") {
    const i = {};
    switch (e) {
      case "supportive":
        i.color = "#4CAF50", i.count = 8;
        break;
      case "exploitative":
        i.color = "#F44336", i.count = 12;
        break;
      case "economic":
        i.color = "#FF9800", i.count = 10;
        break;
    }
    return this.createEffect("interaction", t, i);
  }
  /**
   * Create network formation effect
   */
  createNetworkFormationEffect(t, e) {
    const i = ne(
      (t.x + e.x) / 2,
      (t.y + e.y) / 2
    ), n = {
      spread: 180,
      speed: 2
    };
    return this.createEffect("network_formation", i, n);
  }
  /**
   * Create state change effect
   */
  createStateChangeEffect(t, e) {
    const i = t.position;
    if (!i)
      return "";
    const n = {};
    switch (e) {
      case "autonomy_gain":
        n.color = "#4CAF50", n.gravity = -0.2;
        break;
      case "autonomy_loss":
        n.color = "#F44336", n.gravity = 0.2;
        break;
      case "energy_gain":
        n.color = "#FFEB3B", n.count = 20;
        break;
      case "energy_loss":
        n.color = "#FF9800", n.count = 15;
        break;
    }
    return this.createEffect("state_change", i, n);
  }
  /**
   * Render all particle effects
   */
  render(t) {
    this.p5Instance || (this.p5Instance = t, this.initializeColors());
    const e = performance.now();
    t.push();
    for (const i of this.effects.values())
      this.renderEffect(t, i);
    t.pop(), this.stats.renderTime = performance.now() - e;
  }
  /**
   * Render single effect
   */
  renderEffect(t, e) {
    t.push(), e.config.blendMode && t.blendMode(e.config.blendMode);
    for (const i of e.particles)
      i.isDead || this.renderParticle(t, i);
    t.pop();
  }
  /**
   * Render single particle
   */
  renderParticle(t, e) {
    if (t.push(), t.fill(
      t.red(e.color),
      t.green(e.color),
      t.blue(e.color),
      e.alpha
    ), t.noStroke(), e.properties.trail && e.trail.length > 1) {
      t.strokeWeight(1), t.stroke(
        t.red(e.color),
        t.green(e.color),
        t.blue(e.color),
        e.alpha * 0.3
      );
      for (let i = 0; i < e.trail.length - 1; i++) {
        const n = i / e.trail.length * e.alpha * 0.5;
        t.stroke(
          t.red(e.color),
          t.green(e.color),
          t.blue(e.color),
          n
        );
        const o = e.trail[i], r = e.trail[i + 1];
        o && r && t.line(
          o.x,
          o.y,
          r.x,
          r.y
        );
      }
    }
    t.noStroke(), t.circle(e.position.x, e.position.y, e.size), t.pop();
  }
  /**
   * Get effect configuration
   */
  getEffectConfig(t) {
    return this.defaultConfigs.get(t);
  }
  /**
   * Update effect configuration
   */
  updateEffectConfig(t, e) {
    const i = this.defaultConfigs.get(t);
    i && this.defaultConfigs.set(t, { ...i, ...e });
  }
  /**
   * Stop effect by ID
   */
  stopEffect(t) {
    const e = this.effects.get(t);
    return e ? (e.isComplete = !0, !0) : !1;
  }
  /**
   * Stop all effects of type
   */
  stopEffectsOfType(t) {
    let e = 0;
    for (const i of this.effects.values())
      i.type === t && (i.isComplete = !0, e++);
    return e;
  }
  /**
   * Get performance statistics
   */
  getStats() {
    return { ...this.stats };
  }
  /**
   * Clear all effects
   */
  clear() {
    this.effects.clear(), this.effectQueue = [];
  }
  /**
   * Destroy the particle system
   */
  destroy() {
    this.clear(), this.particlePool = [], this.defaultConfigs.clear(), this.p5Instance = null;
  }
}
class Iu {
  constructor(t = {}) {
    this.p5Instance = null, this.agents = /* @__PURE__ */ new Map(), this.environment = null, this.networkManager = null, this.container = null, this.animationId = null, this.frameStats = {
      frames: 0,
      lastTime: 0,
      fps: 60
    }, this.previousMouseX = 0, this.previousMouseY = 0, this.config = {
      canvas: {
        width: 800,
        height: 600,
        background: 240
      },
      rendering: {
        frameRate: 60,
        enableAntiAliasing: !0,
        pixelDensity: 1
      },
      agents: {
        defaultSize: 8,
        sizeProperty: "energy",
        colorProperty: "autonomy",
        minSize: 4,
        maxSize: 20
      },
      camera: {
        enablePan: !0,
        enableZoom: !0,
        minZoom: 0.1,
        maxZoom: 5
      },
      ...t
    }, this.camera = {
      x: 0,
      y: 0,
      zoom: 1
    }, this.definitionVisualizer = new Jd({
      showIncomplete: !0,
      showProgress: !0,
      highlightMissing: !0,
      animateChanges: !0
    }), this.animationEngine = new Zd(), this.trailSystem = new tu(), this.heatMapSystem = new eu(), this.particleSystem = new iu();
  }
  /**
   * Initialize visualization with container element
   */
  initialize(t) {
    this.container = t, this.p5Instance = new p5((e) => {
      e.setup = () => this.setup(e), e.draw = () => this.draw(e), e.mousePressed = () => this.handleMousePressed(e), e.mouseDragged = () => this.handleMouseDragged(e), e.mouseWheel = (i) => this.handleMouseWheel(e, i), e.windowResized = () => this.handleWindowResize(e);
    }, t), this.trailSystem.setP5Instance(this.p5Instance), this.heatMapSystem.setP5Instance(this.p5Instance), this.particleSystem.setP5Instance(this.p5Instance);
  }
  /**
   * p5Instance.js setup function
   */
  setup(t) {
    t.createCanvas(this.config.canvas.width, this.config.canvas.height), t.frameRate(this.config.rendering.frameRate), t.pixelDensity(this.config.rendering.pixelDensity), this.config.rendering.enableAntiAliasing ? t.smooth() : t.noSmooth(), this.camera = {
      x: this.config.canvas.width / 2,
      y: this.config.canvas.height / 2,
      zoom: 1
    };
  }
  /**
   * p5Instance.js draw function - main rendering loop
   */
  draw(t) {
    this.updateFrameStats();
    const e = performance.now(), i = e - this.frameStats.lastTime;
    this.animationEngine.update(i), this.trailSystem.update(this.agents, e), this.heatMapSystem.update(this.agents, e), this.particleSystem.update(i), t.background(this.config.canvas.background), t.push(), t.translate(this.camera.x, this.camera.y), t.scale(this.camera.zoom), this.environment && this.renderEnvironment(t), this.heatMapSystem.render(t), this.trailSystem.render(t), this.networkManager && this.renderConnections(t), this.renderAgents(t), this.particleSystem.render(t), t.pop(), this.renderUI(t);
  }
  /**
   * Render all agents
   */
  renderAgents(t) {
    for (const e of this.agents.values()) {
      const i = this.environment?.getAgentPosition(e);
      i && (this.definitionVisualizer.updateAgentDefinition(e), this.renderAgentWithDefinition(t, e, i));
    }
  }
  /**
   * Render a single agent with definition extent visualization
   */
  renderAgentWithDefinition(t, e, i) {
    const n = this.calculateAgentVisuals(t, e);
    this.definitionVisualizer.renderAgentWithDefinition(
      t,
      e,
      i,
      n
    );
  }
  /**
   * Render a single agent (legacy method, kept for compatibility)
   */
  // @ts-ignore - keeping for legacy compatibility
  _renderAgent(t, e, i) {
    const n = this.calculateAgentVisuals(t, e);
    switch (t.push(), t.translate(i.x, i.y), n.color, t.fill(n.color), t.stroke(0), t.strokeWeight(1 / this.camera.zoom), n.shape) {
      case "circle":
        t.circle(0, 0, n.size);
        break;
      case "square":
        t.rectMode(t.CENTER), t.square(0, 0, n.size);
        break;
      case "triangle":
        this.drawTriangle(t, n.size);
        break;
    }
    t.pop();
  }
  /**
   * Calculate visual properties for an agent
   *
   * MVP Visual Design: Uses primary colors and geometric shapes
   * - Red: Exploitation/danger states
   * - Blue: Support/safety states
   * - Green: Growth/empowerment states
   * - Yellow: Resources/opportunities
   * - Orange: Vulnerability/warning states
   */
  calculateAgentVisuals(t, e) {
    const i = this.config.agents;
    let n = i.defaultSize;
    if (i.sizeProperty) {
      const c = e.getProperty(i.sizeProperty);
      typeof c == "number" && (n = t.map(c, 0, 100, i.minSize, i.maxSize));
    }
    let o = t.color(100, 150, 255);
    if (i.colorProperty) {
      const c = e.getProperty(i.colorProperty);
      typeof c == "number" && (c < 20 ? o = t.color(220, 53, 69) : c < 40 ? o = t.color(255, 165, 0) : c < 60 ? o = t.color(255, 235, 59) : c < 80 ? o = t.color(13, 110, 253) : o = t.color(40, 167, 69));
    }
    const r = e.getProperty("type") ?? "default", a = this.getAgentShape(r);
    return {
      size: Math.max(i.minSize, n),
      color: o,
      transparency: 255,
      shape: a
    };
  }
  /**
   * Get agent shape based on type (MVP geometric shapes)
   *
   * MVP Design Mapping:
   * - Circles: Community members (default)
   * - Triangles: Leaders/influencers
   * - Squares: Resources/institutions
   *
   * Post-MVP: Will be replaced with custom character artwork
   */
  getAgentShape(t) {
    switch (t) {
      case "leader":
      case "influencer":
        return "triangle";
      case "resource":
      case "institution":
      case "service":
        return "square";
      case "member":
      case "community":
      default:
        return "circle";
    }
  }
  /**
   * Draw triangle shape
   */
  drawTriangle(t, e) {
    const i = e * 0.866;
    t.triangle(
      0,
      -i / 2,
      -e / 2,
      i / 2,
      e / 2,
      i / 2
    );
  }
  /**
   * Render network connections (MVP geometric line visualization)
   *
   * MVP Design:
   * - Supportive connections: Blue lines (#2563EB)
   * - Exploitative connections: Red lines (#DC2626)
   * - Economic connections: Green dashed lines (#059669)
   */
  renderConnections(t) {
    if (!this.networkManager || !this.environment)
      return;
    const e = this.networkManager.getAllConnections();
    for (const i of e) {
      const n = this.agents.get(i.source), o = this.agents.get(i.target);
      if (!n || !o)
        continue;
      const r = this.environment.getAgentPosition(n), a = this.environment.getAgentPosition(o);
      if (!r || !a)
        continue;
      t.push();
      const c = Math.max(1, Math.min(4, i.weight * 3)) / this.camera.zoom;
      switch (t.strokeWeight(c), i.type) {
        case ot.SUPPORTIVE:
          t.stroke(37, 99, 235), t.noFill();
          const l = (r.x + a.x) / 2, h = (r.y + a.y) / 2 - 10;
          t.bezier(
            r.x,
            r.y,
            l,
            h,
            l,
            h,
            a.x,
            a.y
          );
          break;
        case ot.EXPLOITATIVE:
          t.stroke(220, 38, 38), t.noFill(), t.line(r.x, r.y, a.x, a.y);
          break;
        case ot.ECONOMIC:
          t.stroke(5, 150, 105), t.noFill(), this.drawDashedLine(
            t,
            r.x,
            r.y,
            a.x,
            a.y,
            5
          );
          break;
        default:
          t.stroke(100), t.noFill(), t.line(r.x, r.y, a.x, a.y);
          break;
      }
      t.pop();
    }
  }
  /**
   * Draw dashed line for economic connections
   */
  drawDashedLine(t, e, i, n, o, r) {
    const a = Math.sqrt((n - e) ** 2 + (o - i) ** 2), c = Math.floor(a / (r * 2));
    if (c === 0) {
      t.line(e, i, n, o);
      return;
    }
    const l = (n - e) / a, h = (o - i) / a;
    for (let d = 0; d < c; d++) {
      const u = e + l * r * 2 * d, f = i + h * r * 2 * d, g = e + l * r * (2 * d + 1), p = i + h * r * (2 * d + 1);
      t.line(u, f, g, p);
    }
  }
  /**
   * Render environment background (MVP zone visualization)
   *
   * MVP Design:
   * - Safe zones: Light blue overlay (rgba(37, 99, 235, 0.1))
   * - Danger zones: Light red overlay (rgba(220, 38, 38, 0.1))
   * - Resource areas: Light yellow overlay (rgba(254, 240, 138, 0.2))
   * - Neutral areas: Default background (#F5F5F4)
   */
  renderEnvironment(t) {
    if (!this.environment)
      return;
    const e = this.getEnvironmentBounds();
    e && (t.push(), this.renderEnvironmentZones(t, e), t.noFill(), t.stroke(100), t.strokeWeight(2 / this.camera.zoom), t.rect(e.x, e.y, e.width, e.height), t.pop());
  }
  /**
   * Render environment zones with MVP color overlays
   */
  renderEnvironmentZones(t, e) {
    t.fill(37, 99, 235, 25), t.noStroke(), t.rect(e.x, e.y, e.width / 2, e.height / 2), t.fill(220, 38, 38, 25), t.noStroke(), t.rect(
      e.x + e.width / 2,
      e.y + e.height / 2,
      e.width / 2,
      e.height / 2
    ), t.fill(254, 240, 138, 51), t.noStroke(), t.rect(
      e.x + e.width / 2,
      e.y,
      e.width / 2,
      e.height / 2
    );
  }
  /**
   * Get environment boundaries
   */
  getEnvironmentBounds() {
    return {
      x: -this.config.canvas.width / 2,
      y: -this.config.canvas.height / 2,
      width: this.config.canvas.width,
      height: this.config.canvas.height
    };
  }
  /**
   * Render UI overlay
   */
  renderUI(t) {
    t.push(), t.resetMatrix(), t.fill(0), t.noStroke(), t.textAlign(t.LEFT, t.TOP), t.text(`FPS: ${this.frameStats.fps.toFixed(1)}`, 10, 10), t.text(`Agents: ${this.agents.size}`, 10, 25), t.text(`Zoom: ${(this.camera.zoom * 100).toFixed(0)}%`, 10, 40);
    const e = this.getDefinitionStats();
    t.text(`Complete: ${e.complete}`, 10, 55), t.text(`Partial: ${e.partial}`, 10, 70), t.text(`Missing: ${e.missing}`, 10, 85), t.pop();
  }
  /**
   * Handle mouse press events
   */
  handleMousePressed(t) {
    return this.previousMouseX = t.mouseX, this.previousMouseY = t.mouseY, !1;
  }
  /**
   * Handle mouse drag events
   */
  handleMouseDragged(t) {
    if (!this.config.camera.enablePan)
      return !1;
    const e = t.mouseX - this.previousMouseX, i = t.mouseY - this.previousMouseY;
    return this.camera.x += e, this.camera.y += i, this.previousMouseX = t.mouseX, this.previousMouseY = t.mouseY, !1;
  }
  /**
   * Handle mouse wheel events for zooming
   */
  handleMouseWheel(t, e) {
    if (!this.config.camera.enableZoom)
      return !1;
    const i = e.delta > 0 ? 0.9 : 1.1, n = this.camera.zoom * i;
    return this.camera.zoom = Math.max(
      this.config.camera.minZoom,
      Math.min(this.config.camera.maxZoom, n)
    ), !1;
  }
  /**
   * Handle window resize
   */
  handleWindowResize(t) {
    if (this.container) {
      const e = this.container.getBoundingClientRect();
      t.resizeCanvas(e.width, e.height), this.config.canvas.width = e.width, this.config.canvas.height = e.height;
    }
  }
  /**
   * Update frame rate statistics
   */
  updateFrameStats() {
    this.frameStats.frames++;
    const t = Date.now();
    t - this.frameStats.lastTime >= 1e3 && (this.frameStats.fps = this.frameStats.frames, this.frameStats.frames = 0, this.frameStats.lastTime = t);
  }
  /**
   * Set agents to visualize
   */
  setAgents(t) {
    this.agents = t;
  }
  /**
   * Set environment to visualize
   */
  setEnvironment(t) {
    this.environment = t;
  }
  /**
   * Set network manager to visualize connections
   */
  setNetworkManager(t) {
    this.networkManager = t;
  }
  /**
   * Update visualization configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t }, this.p5Instance && t.rendering?.frameRate && this.p5Instance.frameRate(t.rendering.frameRate);
  }
  /**
   * Get current camera state
   */
  getCameraState() {
    return { ...this.camera };
  }
  /**
   * Set camera state
   */
  setCameraState(t) {
    this.camera = { ...this.camera, ...t };
  }
  /**
   * Reset camera to default position
   */
  resetCamera() {
    this.camera = {
      x: this.config.canvas.width / 2,
      y: this.config.canvas.height / 2,
      zoom: 1
    };
  }
  /**
   * Get current frame rate
   */
  getFrameRate() {
    return this.frameStats.fps;
  }
  /**
   * Get definition extent statistics
   */
  getDefinitionStats() {
    const t = this.definitionVisualizer.getAllDefinitionStates();
    let e = 0, i = 0, n = 0;
    return t.forEach((o) => {
      o.isComplete ? e++ : o.completeness > 0 ? i++ : n++;
    }), { complete: e, partial: i, missing: n };
  }
  /**
   * Get definition visualizer instance
   */
  getDefinitionVisualizer() {
    return this.definitionVisualizer;
  }
  /**
   * Enable/disable heat map layer
   */
  toggleHeatMapLayer(t) {
    return this.heatMapSystem.toggleLayer(t);
  }
  /**
   * Enable/disable agent trails
   */
  toggleAgentTrails(t) {
    this.trailSystem.updateConfig({ maxLength: t ? 50 : 0 });
  }
  /**
   * Create particle effect at position
   */
  createParticleEffect(t, e) {
    return this.particleSystem.createEffect(t, e);
  }
  /**
   * Animate agent to new position
   */
  animateAgentToPosition(t, e, i = 1e3) {
    const n = this.agents.get(t);
    if (!n)
      return;
    const o = n.position;
    o && this.animationEngine.animateAgentPosition(
      t,
      o.x,
      o.y,
      e.x,
      e.y,
      i,
      void 0,
      (r, a) => {
        this.environment && this.environment.moveAgent(n, { x: r, y: a });
      }
    );
  }
  /**
   * Get animation engine instance
   */
  getAnimationEngine() {
    return this.animationEngine;
  }
  /**
   * Get trail system instance
   */
  getTrailSystem() {
    return this.trailSystem;
  }
  /**
   * Get heat map system instance
   */
  getHeatMapSystem() {
    return this.heatMapSystem;
  }
  /**
   * Get particle system instance
   */
  getParticleSystem() {
    return this.particleSystem;
  }
  /**
   * Get combined performance statistics
   */
  getAdvancedStats() {
    return {
      visualizer: {
        fps: this.frameStats.fps,
        agents: this.agents.size,
        zoom: this.camera.zoom
      },
      animation: this.animationEngine.getStats(),
      trails: this.trailSystem.getStats(),
      heatMaps: this.heatMapSystem.getStats(),
      particles: this.particleSystem.getStats()
    };
  }
  /**
   * Destroy the visualizer and clean up resources
   */
  destroy() {
    this.animationId && (cancelAnimationFrame(this.animationId), this.animationId = null), this.animationEngine.destroy(), this.trailSystem.destroy(), this.heatMapSystem.destroy(), this.particleSystem.destroy(), this.definitionVisualizer.clear(), this.p5Instance && (this.p5Instance.remove(), this.p5Instance = null), this.agents.clear(), this.environment = null, this.container = null;
  }
}
class Eu {
  constructor(t = {}) {
    this.previousMouse = { x: 0, y: 0 }, this.isDragging = !1, this.animationId = null, this.config = {
      bounds: void 0,
      zoom: {
        min: 0.1,
        max: 5,
        sensitivity: 0.1
      },
      pan: {
        enabled: !0,
        sensitivity: 1,
        smoothing: 0.15
      },
      viewport: {
        width: 800,
        height: 600
      },
      ...t
    };
    const e = this.config.viewport.width / 2, i = this.config.viewport.height / 2;
    this.transform = {
      x: e,
      y: i,
      zoom: 1,
      targetX: e,
      targetY: i,
      targetZoom: 1
    }, this.startAnimation();
  }
  /**
   * Start smooth animation loop
   */
  startAnimation() {
    const t = () => {
      this.updateSmoothing(), this.animationId = requestAnimationFrame(t);
    };
    t();
  }
  /**
   * Update smooth camera transitions
   */
  updateSmoothing() {
    const t = this.config.pan.smoothing;
    this.transform.x += (this.transform.targetX - this.transform.x) * t, this.transform.y += (this.transform.targetY - this.transform.y) * t, this.transform.zoom += (this.transform.targetZoom - this.transform.zoom) * t, this.constrainToBounds();
  }
  /**
   * Pan camera by delta amount
   */
  pan(t, e) {
    if (!this.config.pan.enabled)
      return;
    const i = this.config.pan.sensitivity;
    this.transform.targetX += t * i / this.transform.zoom, this.transform.targetY += e * i / this.transform.zoom, this.constrainToBounds();
  }
  /**
   * Zoom camera at specific screen point
   */
  zoomAt(t, e, i) {
    const n = this.screenToWorld(t, e), o = this.transform.targetZoom * i;
    this.transform.targetZoom = Math.max(
      this.config.zoom.min,
      Math.min(this.config.zoom.max, o)
    );
    const r = this.worldToScreen(n.x, n.y);
    this.transform.targetX += t - r.x, this.transform.targetY += e - r.y, this.constrainToBounds();
  }
  /**
   * Zoom by factor at viewport center
   */
  zoom(t) {
    const e = this.config.viewport.width / 2, i = this.config.viewport.height / 2;
    this.zoomAt(e, i, t);
  }
  /**
   * Convert screen coordinates to world coordinates
   */
  screenToWorld(t, e) {
    const i = (t - this.transform.x) / this.transform.zoom, n = (e - this.transform.y) / this.transform.zoom;
    return { x: i, y: n };
  }
  /**
   * Convert world coordinates to screen coordinates
   */
  worldToScreen(t, e) {
    const i = t * this.transform.zoom + this.transform.x, n = e * this.transform.zoom + this.transform.y;
    return { x: i, y: n };
  }
  /**
   * Check if a world position is visible in the viewport
   */
  isVisible(t, e = 0) {
    const i = this.worldToScreen(t.x, t.y);
    return i.x >= -e && i.x <= this.config.viewport.width + e && i.y >= -e && i.y <= this.config.viewport.height + e;
  }
  /**
   * Get visible world bounds for viewport culling
   */
  getVisibleBounds(t = 50) {
    const e = this.screenToWorld(-t, -t), i = this.screenToWorld(
      this.config.viewport.width + t,
      this.config.viewport.height + t
    );
    return {
      minX: e.x,
      maxX: i.x,
      minY: e.y,
      maxY: i.y
    };
  }
  /**
   * Center camera on world position
   */
  centerOn(t, e) {
    this.transform.targetX = this.config.viewport.width / 2 - t * this.transform.targetZoom, this.transform.targetY = this.config.viewport.height / 2 - e * this.transform.targetZoom, this.constrainToBounds();
  }
  /**
   * Fit world bounds in viewport
   */
  fitBounds(t, e = 50) {
    const i = t.maxX - t.minX, n = t.maxY - t.minY, o = this.config.viewport.width - e * 2, r = this.config.viewport.height - e * 2, a = o / i, c = r / n, l = Math.min(a, c);
    this.transform.targetZoom = Math.max(
      this.config.zoom.min,
      Math.min(this.config.zoom.max, l)
    );
    const h = (t.minX + t.maxX) / 2, d = (t.minY + t.maxY) / 2;
    this.centerOn(h, d);
  }
  /**
   * Handle mouse press for dragging
   */
  handleMousePress(t, e) {
    this.previousMouse = { x: t, y: e }, this.isDragging = !0;
  }
  /**
   * Handle mouse drag
   */
  handleMouseDrag(t, e) {
    if (!this.isDragging)
      return;
    const i = t - this.previousMouse.x, n = e - this.previousMouse.y;
    this.pan(i, n), this.previousMouse = { x: t, y: e };
  }
  /**
   * Handle mouse release
   */
  handleMouseRelease() {
    this.isDragging = !1;
  }
  /**
   * Handle mouse wheel for zooming
   */
  handleMouseWheel(t, e, i) {
    const n = i > 0 ? 1 - this.config.zoom.sensitivity : 1 + this.config.zoom.sensitivity;
    this.zoomAt(t, e, n);
  }
  /**
   * Constrain camera to bounds if set
   */
  constrainToBounds() {
    if (!this.config.bounds)
      return;
    const t = this.config.bounds, e = this.getVisibleBounds(0);
    e.minX < t.minX && (this.transform.targetX += (t.minX - e.minX) * this.transform.targetZoom), e.maxX > t.maxX && (this.transform.targetX -= (e.maxX - t.maxX) * this.transform.targetZoom), e.minY < t.minY && (this.transform.targetY += (t.minY - e.minY) * this.transform.targetZoom), e.maxY > t.maxY && (this.transform.targetY -= (e.maxY - t.maxY) * this.transform.targetZoom);
  }
  /**
   * Update viewport size
   */
  updateViewport(t, e) {
    this.config.viewport.width = t, this.config.viewport.height = e;
  }
  /**
   * Get current camera position
   */
  getPosition() {
    return {
      x: this.transform.x,
      y: this.transform.y
    };
  }
  /**
   * Get current zoom level
   */
  getZoom() {
    return this.transform.zoom;
  }
  /**
   * Get complete transform state
   */
  getTransform() {
    return { ...this.transform };
  }
  /**
   * Set camera bounds
   */
  setBounds(t) {
    this.config = { ...this.config, bounds: t }, this.constrainToBounds();
  }
  /**
   * Update camera configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t }, t.zoom && (this.transform.targetZoom = Math.max(
      this.config.zoom.min,
      Math.min(this.config.zoom.max, this.transform.targetZoom)
    )), this.constrainToBounds();
  }
  /**
   * Reset camera to default state
   */
  reset() {
    const t = this.config.viewport.width / 2, e = this.config.viewport.height / 2;
    this.transform.targetX = t, this.transform.targetY = e, this.transform.targetZoom = 1;
  }
  /**
   * Clean up resources
   */
  destroy() {
    this.animationId && (cancelAnimationFrame(this.animationId), this.animationId = null);
  }
  /**
   * Get viewport width
   */
  getViewportWidth() {
    return this.config.viewport.width;
  }
  /**
   * Get viewport height
   */
  getViewportHeight() {
    return this.config.viewport.height;
  }
}
class Ou extends st {
  constructor(t, e = {}) {
    super(), this.agents = /* @__PURE__ */ new Map(), this.selectedAgents = /* @__PURE__ */ new Set(), this.mouseState = {
      isDown: !1,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      button: 0,
      isDragging: !1
    }, this.selectionRect = null, this.keyState = /* @__PURE__ */ new Set(), this.canvas = null, this.boundHandlers = /* @__PURE__ */ new Map(), this.camera = t, this.config = {
      mouse: {
        enableSelection: !0,
        enableDragging: !0,
        dragThreshold: 5
      },
      keyboard: {
        enableShortcuts: !0,
        shortcuts: /* @__PURE__ */ new Map([
          ["KeyR", "resetCamera"],
          ["KeyA", "selectAll"],
          ["Escape", "clearSelection"],
          ["Delete", "deleteSelected"]
        ])
      },
      touch: {
        enableGestures: !0,
        pinchSensitivity: 0.1
      },
      ...e
    };
  }
  /**
   * Initialize input handling with canvas element
   */
  initialize(t) {
    this.canvas = t, this.bindEvents();
  }
  /**
   * Bind all input event handlers
   */
  bindEvents() {
    this.canvas && (this.addHandler("mousedown", (t) => this.handleMouseDown(t)), this.addHandler("mousemove", (t) => this.handleMouseMove(t)), this.addHandler("mouseup", (t) => this.handleMouseUp(t)), this.addHandler("wheel", (t) => this.handleWheel(t)), this.addHandler(
      "contextmenu",
      (t) => this.handleContextMenu(t)
    ), document.addEventListener("keydown", this.handleKeyDown.bind(this)), document.addEventListener("keyup", this.handleKeyUp.bind(this)), this.config.touch.enableGestures && (this.addHandler(
      "touchstart",
      (t) => this.handleTouchStart(t)
    ), this.addHandler("touchmove", (t) => this.handleTouchMove(t)), this.addHandler("touchend", (t) => this.handleTouchEnd(t))));
  }
  /**
   * Add event handler with cleanup tracking
   */
  addHandler(t, e) {
    this.canvas && (this.canvas.addEventListener(t, e), this.boundHandlers.set(t, e));
  }
  /**
   * Handle mouse down events
   */
  handleMouseDown(t) {
    if (!this.canvas)
      return;
    t.preventDefault();
    const e = this.canvas.getBoundingClientRect();
    if (this.mouseState = {
      isDown: !0,
      startX: t.clientX - e.left,
      startY: t.clientY - e.top,
      currentX: t.clientX - e.left,
      currentY: t.clientY - e.top,
      button: t.button,
      isDragging: !1
    }, t.button === 2 || t.button === 1) {
      this.camera.handleMousePress(
        this.mouseState.currentX,
        this.mouseState.currentY
      );
      return;
    }
    t.button === 0 && this.config.mouse.enableSelection && this.startSelection(
      this.mouseState.startX,
      this.mouseState.startY,
      t.ctrlKey || t.metaKey
    );
  }
  /**
   * Handle mouse move events
   */
  handleMouseMove(t) {
    if (!this.canvas || !this.mouseState.isDown)
      return;
    const e = this.canvas.getBoundingClientRect();
    if (this.mouseState.currentX = t.clientX - e.left, this.mouseState.currentY = t.clientY - e.top, Math.sqrt(
      Math.pow(this.mouseState.currentX - this.mouseState.startX, 2) + Math.pow(this.mouseState.currentY - this.mouseState.startY, 2)
    ) > this.config.mouse.dragThreshold && (this.mouseState.isDragging = !0), this.mouseState.button === 2 || this.mouseState.button === 1) {
      this.camera.handleMouseDrag(
        this.mouseState.currentX,
        this.mouseState.currentY
      );
      return;
    }
    this.mouseState.button === 0 && this.mouseState.isDragging && this.config.mouse.enableSelection && this.updateSelectionRect();
  }
  /**
   * Handle mouse up events
   */
  handleMouseUp(t) {
    this.mouseState.isDown && ((this.mouseState.button === 2 || this.mouseState.button === 1) && this.camera.handleMouseRelease(), this.mouseState.button === 0 && this.config.mouse.enableSelection && (this.mouseState.isDragging ? this.completeRectangleSelection(t.ctrlKey || t.metaKey) : this.handleSingleClick(
      this.mouseState.startX,
      this.mouseState.startY,
      t.ctrlKey || t.metaKey
    )), this.mouseState.isDown = !1, this.mouseState.isDragging = !1, this.selectionRect = null);
  }
  /**
   * Handle mouse wheel events
   */
  handleWheel(t) {
    if (!this.canvas)
      return;
    t.preventDefault();
    const e = this.canvas.getBoundingClientRect(), i = t.clientX - e.left, n = t.clientY - e.top;
    this.camera.handleMouseWheel(i, n, t.deltaY);
  }
  /**
   * Handle context menu events
   */
  handleContextMenu(t) {
    if (t.preventDefault(), !this.canvas)
      return;
    const e = this.canvas.getBoundingClientRect(), i = t.clientX - e.left, n = t.clientY - e.top, o = this.camera.screenToWorld(i, n), r = this.findAgentAtPosition(o);
    this.emit("contextMenu", { position: o, agent: r });
  }
  /**
   * Handle keyboard down events
   */
  handleKeyDown(t) {
    if (!this.config.keyboard.enableShortcuts)
      return;
    this.keyState.add(t.code);
    const e = this.config.keyboard.shortcuts.get(t.code);
    e && (t.preventDefault(), this.executeKeyboardAction(e));
  }
  /**
   * Handle keyboard up events
   */
  handleKeyUp(t) {
    this.keyState.delete(t.code);
  }
  /**
   * Execute keyboard action
   */
  executeKeyboardAction(t) {
    switch (t) {
      case "resetCamera":
        this.camera.reset();
        break;
      case "selectAll":
        this.selectAllAgents();
        break;
      case "clearSelection":
        this.clearSelection();
        break;
    }
  }
  /**
   * Handle touch start events
   */
  handleTouchStart(t) {
    if (t.touches.length === 1) {
      const e = t.touches[0], i = new MouseEvent("mousedown", {
        clientX: e.clientX,
        clientY: e.clientY,
        button: 0
      });
      this.handleMouseDown(i);
    }
  }
  /**
   * Handle touch move events
   */
  handleTouchMove(t) {
    if (t.preventDefault(), t.touches.length === 1) {
      const e = t.touches[0], i = new MouseEvent("mousemove", {
        clientX: e.clientX,
        clientY: e.clientY,
        button: 0
      });
      this.handleMouseMove(i);
    }
  }
  /**
   * Handle touch end events
   */
  handleTouchEnd(t) {
    const e = new MouseEvent("mouseup", {
      button: 0
    });
    this.handleMouseUp(e);
  }
  /**
   * Start selection process
   */
  startSelection(t, e, i) {
    i || this.clearSelection(), this.selectionRect = {
      startX: t,
      startY: e,
      endX: t,
      endY: e
    };
  }
  /**
   * Update selection rectangle
   */
  updateSelectionRect() {
    this.selectionRect && (this.selectionRect.endX = this.mouseState.currentX, this.selectionRect.endY = this.mouseState.currentY);
  }
  /**
   * Complete rectangle selection
   */
  completeRectangleSelection(t) {
    if (!this.selectionRect)
      return;
    const e = this.findAgentsInRectangle(this.selectionRect);
    t ? e.forEach((i) => this.addToSelection(i)) : this.setSelection(e), e.length > 0 && this.emit("multipleSelected", { agents: e }), this.selectionRect = null;
  }
  /**
   * Handle single click selection
   */
  handleSingleClick(t, e, i) {
    const n = this.camera.screenToWorld(t, e), o = this.findAgentAtPosition(n);
    o ? (i ? this.toggleSelection(o) : this.setSelection([o]), this.emit("agentSelected", { agent: o, position: n })) : i || this.clearSelection();
  }
  /**
   * Find agent at world position
   */
  findAgentAtPosition(t) {
    const e = 10 / this.camera.getZoom();
    for (const i of this.agents.values()) {
      const n = i.position;
      if (n && Math.sqrt(
        Math.pow(t.x - n.x, 2) + Math.pow(t.y - n.y, 2)
      ) <= e)
        return i;
    }
    return null;
  }
  /**
   * Find agents within rectangle
   */
  findAgentsInRectangle(t) {
    const e = Math.min(t.startX, t.endX), i = Math.max(t.startX, t.endX), n = Math.min(t.startY, t.endY), o = Math.max(t.startY, t.endY), r = [];
    for (const a of this.agents.values()) {
      const c = a.position;
      if (c) {
        const l = this.camera.worldToScreen(c.x, c.y);
        l.x >= e && l.x <= i && l.y >= n && l.y <= o && r.push(a);
      }
    }
    return r;
  }
  /**
   * Set agents map for selection
   */
  setAgents(t) {
    this.agents = t;
  }
  /**
   * Add agent to selection
   */
  addToSelection(t) {
    this.selectedAgents.add(t.id);
  }
  /**
   * Remove agent from selection
   */
  removeFromSelection(t) {
    this.selectedAgents.delete(t.id), this.emit("agentDeselected", { agent: t });
  }
  /**
   * Toggle agent selection
   */
  toggleSelection(t) {
    this.selectedAgents.has(t.id) ? this.removeFromSelection(t) : this.addToSelection(t);
  }
  /**
   * Set selection to specific agents
   */
  setSelection(t) {
    this.clearSelection(), t.forEach((e) => this.addToSelection(e));
  }
  /**
   * Select all agents
   */
  selectAllAgents() {
    const t = Array.from(this.agents.values());
    this.setSelection(t), this.emit("multipleSelected", { agents: t });
  }
  /**
   * Clear all selections
   */
  clearSelection() {
    this.selectedAgents.clear(), this.emit("selectionCleared");
  }
  /**
   * Get currently selected agents
   */
  getSelectedAgents() {
    return Array.from(this.selectedAgents).map((t) => this.agents.get(t)).filter((t) => t !== void 0);
  }
  /**
   * Check if agent is selected
   */
  isSelected(t) {
    return this.selectedAgents.has(t.id);
  }
  /**
   * Get current selection rectangle for rendering
   */
  getSelectionRect() {
    return this.selectionRect;
  }
  /**
   * Update input configuration
   */
  updateConfig(t) {
    this.config = { ...this.config, ...t };
  }
  /**
   * Clean up event listeners
   */
  destroy() {
    if (this.canvas)
      for (const [t, e] of this.boundHandlers)
        this.canvas.removeEventListener(t, e);
    document.removeEventListener("keydown", this.handleKeyDown.bind(this)), document.removeEventListener("keyup", this.handleKeyUp.bind(this)), this.boundHandlers.clear(), this.selectedAgents.clear(), this.keyState.clear(), this.canvas = null;
  }
}
export {
  ut as ActionNode,
  mo as Agent,
  Jd as AgentDefinitionVisualizer,
  Dr as AgentManager,
  tu as AgentTrailSystem,
  Zd as AnimationEngine,
  yi as BaseAgent,
  de as BehaviorNode,
  Er as BehaviorPatterns,
  Pi as BehaviorTree,
  Eu as Camera,
  mu as ChartVisualizer,
  wn as CompositeNode,
  xe as ConditionNode,
  xu as ConfigurationManager,
  ot as ConnectionType,
  se as ContinuousSpace,
  uu as DataCollector,
  gu as DataExporter,
  wo as DecoratorNode,
  ae as Easing,
  Tu as EconomicMLModel,
  bu as EnhancedMetrics,
  bo as Environment,
  pu as ExportManager,
  Pu as FlockingMLModel,
  Mu as GenericDataCollector,
  Zt as Grid2D,
  eu as HeatMapSystem,
  Ou as InputManager,
  kr as InteractionEngine,
  au as InverterNode,
  Wd as MLAgent,
  Ae as MLPerformanceManager,
  Yd as MODEL_ELEMENTS,
  vu as MathUtils,
  Et as ModelRegistry,
  Ri as MovementBehaviors,
  yo as MovingAgent,
  $d as NSMnumBehavior,
  br as NSMnumTable,
  oe as NetworkAgent,
  ou as NetworkFormation,
  ku as NetworkFormationModel,
  Zi as NetworkManager,
  U as NodeStatus,
  ru as ParallelNode,
  wu as ParameterTuner,
  iu as ParticleEffectsSystem,
  du as PerformanceBenchmark,
  Fi as PropertyConditions,
  Ji as RandomScheduler,
  cu as RepeaterNode,
  Ir as ResourceBehaviors,
  xo as Scheduler,
  tn as SelectorNode,
  ai as SequenceNode,
  Vn as SequentialScheduler,
  Li as SocialBehaviors,
  su as SocialInfluence,
  zn as StateEncoder,
  fu as StatisticsEngine,
  bn as TensorFlowChooser,
  yu as TrajectoryExporter,
  hu as UtilityBehaviors,
  Iu as Visualizer,
  lu as WaitNode,
  Cu as keyedRows,
  Su as keyingItems,
  R as random,
  _u as readKeys,
  Du as runModel,
  Bn as seedRandom,
  Tr as seededGenerator,
  Au as tableFromJSON
};
