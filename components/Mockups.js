import { Icon } from "./Icons";
import { BrandMark } from "./Logo";

export function PhoneFrame({ children, label, className = "" }) {
  return (
    <div
      aria-label={label}
      className={`phone ${className}`}
      role="img"
    >
      <span className="phone__notch" aria-hidden="true" />
      <div aria-hidden="true" className="phone__screen">
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="app-status">
      <span>9:41</span>
      <span className="app-status__signal">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

const TABS = [
  { id: "home", icon: "home", label: "Home" },
  { id: "transactions", icon: "receipt", label: "Activity" },
  { id: "budget", icon: "pie", label: "Budget" },
  { id: "savings", icon: "trend", label: "Savings" },
];

function TabBar({ active }) {
  return (
    <div className="app-tabbar">
      {TABS.map((tab) => (
        <span
          className={`app-tabbar__item ${active === tab.id ? "is-active" : ""}`}
          key={tab.id}
        >
          <Icon name={tab.icon} size={17} />
          <small>{tab.label}</small>
        </span>
      ))}
    </div>
  );
}

function TransactionRow({ icon, label, category, amount, tone = "expense" }) {
  return (
    <div className="app-transaction">
      <span className={`app-transaction__icon app-transaction__icon--${tone}`}>
        <Icon name={icon} size={16} />
      </span>
      <span className="app-transaction__body">
        <strong>{label}</strong>
        <small>{category}</small>
      </span>
      <span className={`app-transaction__amount app-transaction__amount--${tone}`}>
        {amount}
      </span>
    </div>
  );
}

export function DashboardScreen() {
  return (
    <div className="app-screen">
      <StatusBar />
      <div className="app-greeting">
        <span>
          <small>Good morning,</small>
          <strong>Felix</strong>
        </span>
        <span className="app-avatar">F</span>
      </div>

      <div className="app-balance">
        <small>Total balance</small>
        <strong>MWK 386,500</strong>
        <div className="app-balance__split">
          <span>
            <i className="dot dot--green" />
            Income <b>+620,000</b>
          </span>
          <span>
            <i className="dot dot--coral" />
            Expenses <b>-233,500</b>
          </span>
        </div>
      </div>

      <div className="app-quick">
        <span>
          <b className="app-quick__icon app-quick__icon--green">
            <Icon name="plus" size={15} />
          </b>
          <small>Income</small>
        </span>
        <span>
          <b className="app-quick__icon app-quick__icon--coral">
            <Icon name="minus" size={15} />
          </b>
          <small>Expense</small>
        </span>
        <span>
          <b className="app-quick__icon app-quick__icon--teal">
            <Icon name="pie" size={15} />
          </b>
          <small>Budget</small>
        </span>
        <span>
          <b className="app-quick__icon app-quick__icon--violet">
            <Icon name="trend" size={15} />
          </b>
          <small>Savings</small>
        </span>
      </div>

      <div className="app-section-title">
        <strong>Recent transactions</strong>
        <span>View all</span>
      </div>

      <div className="app-list">
        <TransactionRow
          amount="+MWK 620,000"
          category="Income"
          icon="briefcase"
          label="Salary"
          tone="income"
        />
        <TransactionRow
          amount="-MWK 42,000"
          category="Food &amp; Dining"
          icon="wallet"
          label="Groceries"
        />
        <TransactionRow
          amount="-MWK 120,000"
          category="Housing"
          icon="home"
          label="Rent"
        />
        <TransactionRow
          amount="-MWK 27,500"
          category="Utilities"
          icon="cloud"
          label="Electricity"
        />
      </div>

      <TabBar active="home" />
    </div>
  );
}

function BudgetRow({ color, icon, name, spent, limit, percent, tone }) {
  return (
    <div className="app-budget-row">
      <div className="app-budget-row__top">
        <span className="app-budget-row__name">
          <i style={{ background: color }} />
          <Icon name={icon} size={14} />
          <strong>{name}</strong>
        </span>
        <span className={`app-budget-row__percent app-budget-row__percent--${tone}`}>
          {percent}%
        </span>
      </div>
      <div className="app-progress">
        <i
          className={`app-progress__fill app-progress__fill--${tone}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="app-budget-row__meta">
        <span>MWK {spent}</span>
        <span>of {limit}</span>
      </div>
    </div>
  );
}

export function BudgetScreen() {
  return (
    <div className="app-screen">
      <StatusBar />
      <div className="app-title-row">
        <span>
          <small>Monthly budget</small>
          <strong>This month</strong>
        </span>
        <span className="app-round-button">
          <Icon name="plus" size={18} />
        </span>
      </div>

      <div className="app-budget-summary">
        <div>
          <small>Budgeted</small>
          <strong>MWK 300,000</strong>
        </div>
        <div>
          <small>Spent</small>
          <strong className="is-coral">MWK 172,500</strong>
        </div>
        <div>
          <small>Remaining</small>
          <strong className="is-green">MWK 127,500</strong>
        </div>
      </div>

      <div className="app-overall">
        <span>
          <small>Overall spending</small>
          <b>58%</b>
        </span>
        <div className="app-progress app-progress--lg">
          <i className="app-progress__fill" style={{ width: "58%" }} />
        </div>
      </div>

      <div className="app-section-title">
        <strong>By category</strong>
      </div>

      <div className="app-budget-list">
        <BudgetRow
          color="#FF9800"
          icon="wallet"
          limit="100,000"
          name="Food &amp; Dining"
          percent={72}
          spent="72,000"
          tone="warning"
        />
        <BudgetRow
          color="#2196F3"
          icon="trend"
          limit="100,000"
          name="Transportation"
          percent={44}
          spent="44,000"
          tone="teal"
        />
        <BudgetRow
          color="#9C27B0"
          icon="cloud"
          limit="30,000"
          name="Utilities"
          percent={92}
          spent="27,500"
          tone="danger"
        />
        <BudgetRow
          color="#FF5722"
          icon="receipt"
          limit="70,000"
          name="Shopping"
          percent={41}
          spent="29,000"
          tone="teal"
        />
      </div>

      <TabBar active="budget" />
    </div>
  );
}

export function SavingsScreen() {
  return (
    <div className="app-screen">
      <StatusBar />
      <div className="app-title-row">
        <span>
          <small>Plan ahead</small>
          <strong>Savings goals</strong>
        </span>
        <span className="app-round-button">
          <Icon name="plus" size={18} />
        </span>
      </div>

      <div className="app-savings-summary">
        <div>
          <span className="app-savings-summary__icon">
            <Icon name="wallet" size={16} />
          </span>
          <small>Total saved</small>
          <strong>MWK 107,000</strong>
        </div>
        <div>
          <span className="app-savings-summary__icon app-savings-summary__icon--violet">
            <Icon name="target" size={16} />
          </span>
          <small>Active goals</small>
          <strong className="is-violet">2 goals</strong>
        </div>
      </div>

      <div className="app-section-title">
        <strong>Savings goals</strong>
        <span>Add goal</span>
      </div>

      <div className="app-goal">
        <div className="app-goal__top">
          <span>
            <b className="app-goal__icon">
              <Icon name="shield" size={17} />
            </b>
            <span>
              <strong>Emergency Fund</strong>
              <small>Due 30 Nov 2026</small>
            </span>
          </span>
          <b>62%</b>
        </div>
        <div className="app-progress">
          <i className="app-progress__fill app-progress__fill--coral" style={{ width: "62%" }} />
        </div>
        <div className="app-goal__meta">
          <span>Saved MWK 62,000</span>
          <span>Target MWK 100,000</span>
        </div>
      </div>

      <div className="app-goal app-goal--compact">
        <div className="app-goal__top">
          <span>
            <b className="app-goal__icon app-goal__icon--violet">
              <Icon name="layers" size={17} />
            </b>
            <span>
              <strong>New Laptop</strong>
              <small>Due 15 Jan 2027</small>
            </span>
          </span>
          <b>45%</b>
        </div>
        <div className="app-progress">
          <i className="app-progress__fill app-progress__fill--violet" style={{ width: "45%" }} />
        </div>
      </div>

      <div className="app-goal app-goal--compact">
        <div className="app-goal__top">
          <span>
            <b className="app-goal__icon">
              <Icon name="wallet" size={17} />
            </b>
            <span>
              <strong>School Fees</strong>
              <small>Due 10 Aug 2027</small>
            </span>
          </span>
          <b>28%</b>
        </div>
        <div className="app-progress">
          <i className="app-progress__fill" style={{ width: "28%" }} />
        </div>
      </div>

      <TabBar active="savings" />
    </div>
  );
}

export function TransactionsScreen() {
  return (
    <div className="app-screen">
      <StatusBar />
      <div className="app-month">
        <span className="app-month__arrow">
          <Icon name="arrowLeft" size={16} />
        </span>
        <strong>This month</strong>
        <span className="app-month__arrow">
          <Icon name="arrowRight" size={16} />
        </span>
      </div>

      <div className="app-summary">
        <span>
          <Icon name="arrowDown" size={16} />
          <small>Income</small>
          <strong className="is-green">620,000</strong>
        </span>
        <span>
          <Icon name="arrowUp" size={16} />
          <small>Expenses</small>
          <strong className="is-coral">233,500</strong>
        </span>
      </div>

      <div className="app-date-label">
        <strong>Today</strong>
        <span>04 Dec</span>
      </div>
      <div className="app-list app-list--bordered">
        <TransactionRow
          amount="-MWK 42,000"
          category="Food &amp; Dining"
          icon="wallet"
          label="Groceries"
        />
        <TransactionRow
          amount="-MWK 12,500"
          category="Transportation"
          icon="receipt"
          label="Fuel"
        />
      </div>

      <div className="app-date-label">
        <strong>Yesterday</strong>
        <span>03 Dec</span>
      </div>
      <div className="app-list app-list--bordered">
        <TransactionRow
          amount="+MWK 620,000"
          category="Salary"
          icon="briefcase"
          label="Monthly salary"
          tone="income"
        />
        <TransactionRow
          amount="-MWK 120,000"
          category="Housing"
          icon="home"
          label="Rent"
        />
      </div>

      <TabBar active="transactions" />
    </div>
  );
}

export function AnalysisScreen() {
  return (
    <div className="app-screen">
      <StatusBar />
      <div className="app-title-row">
        <span>
          <small>This month</small>
          <strong>Monthly review</strong>
        </span>
      </div>
      <div className="app-summary">
        <span>
          <Icon name="arrowDown" size={16} />
          <small>Income</small>
          <strong className="is-green">620,000</strong>
        </span>
        <span>
          <Icon name="arrowUp" size={16} />
          <small>Expenses</small>
          <strong className="is-coral">233,500</strong>
        </span>
      </div>
      <div className="app-section-title">
        <strong>Top categories</strong>
      </div>
      <div className="app-budget-list">
        <BudgetRow
          color="#FF9800"
          icon="wallet"
          limit="100,000"
          name="Food &amp; Dining"
          percent={72}
          spent="72,000"
          tone="warning"
        />
        <BudgetRow
          color="#2196F3"
          icon="trend"
          limit="100,000"
          name="Transportation"
          percent={44}
          spent="44,000"
          tone="teal"
        />
        <BudgetRow
          color="#9C27B0"
          icon="cloud"
          limit="30,000"
          name="Utilities"
          percent={92}
          spent="27,500"
          tone="danger"
        />
      </div>
      <TabBar active="budget" />
    </div>
  );
}

export function ExpenseScreen() {
  return (
    <div className="app-screen">
      <StatusBar />
      <div className="app-sheet-header">
        <span className="app-round-button app-round-button--ghost">
          <Icon name="close" size={17} />
        </span>
        <strong>Add expense</strong>
        <span className="app-round-button app-round-button--ghost" />
      </div>

      <div className="app-form">
        <label>Amount</label>
        <div className="app-amount-input">
          <small>MWK</small>
          <strong>42,000</strong>
        </div>

        <label>Category</label>
        <div className="app-select">
          <span>
            <i style={{ background: "#FF9800" }} />
            Food &amp; Dining
          </span>
          <Icon name="chevronDown" size={16} />
        </div>

        <label>Note</label>
        <div className="app-note-input">Weekly groceries</div>
      </div>

      <span className="app-save">Save expense</span>
    </div>
  );
}

export function AuthScreen() {
  return (
    <div className="app-screen app-screen--auth">
      <StatusBar />
      <div className="app-auth">
        <BrandMark size={64} />
        <h3>Welcome back</h3>
        <p>Sign in with your email and passkey.</p>
        <div className="app-form app-form--auth">
          <label>Email</label>
          <div className="app-field">ama</div>
          <label>Passkey</label>
          <div className="app-passkey">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <span className="app-save">Sign in</span>
        <span className="app-auth__link">Forgot passkey?</span>
      </div>
    </div>
  );
}

export function OnboardingScreen() {
  return (
    <div className="app-screen app-screen--onboarding">
      <StatusBar />
      <div className="app-onboarding">
        <span className="app-onboarding__icon">
          <Icon name="wallet" size={48} />
        </span>
        <h3>Track every shilling.</h3>
        <p>Monitor your spending and see where your money goes every month.</p>
        <div className="app-dots">
          <i className="is-active" />
          <i />
          <i />
        </div>
        <span className="app-save">Next</span>
      </div>
    </div>
  );
}

export function DashboardPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr dashboard mockup showing a sample balance of MWK 386,500, income, expenses, quick actions, and recent transactions."
    >
      <DashboardScreen />
    </PhoneFrame>
  );
}

export function BudgetPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr budget mockup showing sample monthly budgets and category progress bars."
    >
      <BudgetScreen />
    </PhoneFrame>
  );
}

export function SavingsPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr savings mockup showing sample savings goals and investments."
    >
      <SavingsScreen />
    </PhoneFrame>
  );
}

export function TransactionsPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr transactions mockup showing sample income and expense entries grouped by date."
    >
      <TransactionsScreen />
    </PhoneFrame>
  );
}

export function AnalysisPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr analysis mockup showing the current month-end placeholder screen."
    >
      <AnalysisScreen />
    </PhoneFrame>
  );
}

export function ExpensePhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr add expense mockup showing amount, category, and note fields."
    >
      <ExpenseScreen />
    </PhoneFrame>
  );
}

export function AuthPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr sign-in mockup showing email and four-digit passkey fields."
    >
      <AuthScreen />
    </PhoneFrame>
  );
}

export function OnboardingPhone({ className = "" }) {
  return (
    <PhoneFrame
      className={className}
      label="Illustrative Budgtr onboarding mockup showing the first welcome slide."
    >
      <OnboardingScreen />
    </PhoneFrame>
  );
}
