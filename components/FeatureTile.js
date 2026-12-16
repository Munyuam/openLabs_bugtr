import { Icon } from "./Icons";

function Person({ tone = "teal", style }) {
  return (
    <span className={`ft-person ft-person--${tone}`} style={style} aria-hidden="true">
      <span className="ft-person__head" />
      <span className="ft-person__body" />
    </span>
  );
}

function MiniPhone({ children, tone = "light" }) {
  return (
    <div className={`ft-phone ft-phone--${tone}`} aria-hidden="true">
      <span className="ft-phone__notch" />
      <div className="ft-phone__screen">{children}</div>
    </div>
  );
}

const SCENES = {
  accounts: (
    <div className="feature-tile__scene feature-tile__scene--teal">
      <div className="ft-scene">
        <MiniPhone>
          <div className="ft-ui-title">My accounts</div>
          <div className="ft-ui-row">
            <span className="ft-ui-dot" style={{ background: "#0f3d3e" }} />
            <span>Cash</span>
            <b>45,000</b>
          </div>
          <div className="ft-ui-row">
            <span className="ft-ui-dot" style={{ background: "#4f9d8f" }} />
            <span>Bank</span>
            <b>320,000</b>
          </div>
          <div className="ft-ui-row is-muted">
            <span className="ft-ui-dot" style={{ background: "#d7d1c8" }} />
            <span>Wallet</span>
            <b>12,500</b>
          </div>
        </MiniPhone>
        <Person tone="teal" />
      </div>
    </div>
  ),
  transactions: (
    <div className="feature-tile__scene feature-tile__scene--coral">
      <div className="ft-scene">
        <Person tone="coral" />
        <MiniPhone>
          <div className="ft-ui-title">Add expense</div>
          <div className="ft-ui-amount">MWK 4,200</div>
          <div className="ft-ui-row">
            <span className="ft-ui-dot" style={{ background: "#e37262" }} />
            <span>Food</span>
            <b>-</b>
          </div>
          <div className="ft-ui-btn">Save</div>
        </MiniPhone>
      </div>
    </div>
  ),
  budgets: (
    <div className="feature-tile__scene feature-tile__scene--amber">
      <div className="ft-scene">
        <MiniPhone>
          <div className="ft-ui-title">This month</div>
          <div className="ft-ui-bar-row">
            <span>Food</span>
            <div className="ft-ui-bar"><i style={{ width: "72%", background: "#d88a2f" }} /></div>
          </div>
          <div className="ft-ui-bar-row">
            <span>Transport</span>
            <div className="ft-ui-bar"><i style={{ width: "44%", background: "#0f3d3e" }} /></div>
          </div>
          <div className="ft-ui-bar-row">
            <span>Bills</span>
            <div className="ft-ui-bar"><i style={{ width: "28%", background: "#7a9a98" }} /></div>
          </div>
        </MiniPhone>
        <Person tone="amber" />
      </div>
    </div>
  ),
  savings: (
    <div className="feature-tile__scene feature-tile__scene--violet">
      <div className="ft-scene">
        <Person tone="violet" />
        <MiniPhone>
          <div className="ft-ui-title">Savings goal</div>
          <div className="ft-ui-goal">
            <Icon name="target" size={18} />
          </div>
          <div className="ft-ui-amount ft-ui-amount--sm">62%</div>
          <div className="ft-ui-bar"><i style={{ width: "62%", background: "#7655b5" }} /></div>
          <div className="ft-ui-sub">New laptop</div>
        </MiniPhone>
      </div>
    </div>
  ),
  recovery: (
    <div className="feature-tile__scene feature-tile__scene--coral">
      <div className="ft-scene">
        <MiniPhone>
          <div className="ft-ui-title">Forgot passkey?</div>
          <div className="ft-ui-goal ft-ui-goal--coral">
            <Icon name="shield" size={18} />
          </div>
          <div className="ft-ui-field">you@email.com</div>
          <div className="ft-ui-btn ft-ui-btn--coral">Recover</div>
        </MiniPhone>
        <Person tone="coral" />
      </div>
    </div>
  ),
  updates: (
    <div className="feature-tile__scene feature-tile__scene--teal">
      <div className="ft-scene">
        <Person tone="teal" />
        <MiniPhone>
          <div className="ft-ui-badge">New</div>
          <div className="ft-ui-title">Update ready</div>
          <div className="ft-ui-goal">
            <Icon name="cloud" size={18} />
          </div>
          <div className="ft-ui-sub">Improvements installed in-app</div>
          <div className="ft-ui-btn">Update</div>
        </MiniPhone>
      </div>
    </div>
  ),
};

export default function FeatureTile({ icon, title, description, scene }) {
  return (
    <article className="feature-tile">
      {SCENES[scene] || SCENES[icon] || (
        <div className="feature-tile__scene feature-tile__scene--teal">
          <div className="ft-scene">
            <MiniPhone>
              <div className="ft-ui-goal"><Icon name={icon} size={18} /></div>
            </MiniPhone>
            <Person tone="teal" />
          </div>
        </div>
      )}
      <div className="feature-tile__body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
