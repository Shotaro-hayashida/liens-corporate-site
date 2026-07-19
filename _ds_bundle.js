/* @ds-bundle: {"format":4,"namespace":"LienDesignSystem_caf7e1","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Dialog","sourcePath":"components/surfaces/Dialog.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"d5a1d99c30c1","components/feedback/Badge.jsx":"581881059e33","components/feedback/Tag.jsx":"69883192d3cd","components/feedback/Toast.jsx":"b1130a84af3c","components/feedback/Tooltip.jsx":"7936e53777dc","components/forms/Checkbox.jsx":"f1948201a4be","components/forms/Input.jsx":"236c3172586f","components/forms/Radio.jsx":"aad80ba3c82d","components/forms/Select.jsx":"d32e82239c1f","components/forms/Switch.jsx":"c94ce9799fba","components/navigation/Tabs.jsx":"3a2d52300c8c","components/surfaces/Card.jsx":"137552126f68","components/surfaces/Dialog.jsx":"f78f599de461","ui_kits/corporate-site/CompanyScreen.jsx":"9c8cc9c98531","ui_kits/corporate-site/ContactScreen.jsx":"1861af8b0611","ui_kits/corporate-site/HomeScreen.jsx":"fc4d5197e827","ui_kits/corporate-site/ServiceScreen.jsx":"885497b52204","ui_kits/corporate-site/Shared.jsx":"59c1c2c7496d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LienDesignSystem_caf7e1 = window.LienDesignSystem_caf7e1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick,
  type = 'button'
}) {
  const pad = {
    sm: '8px 16px',
    md: '12px 24px',
    lg: '16px 32px'
  }[size];
  const fontSize = {
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem'
  }[size];
  const base = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--weight-medium)',
    fontSize,
    padding: pad,
    borderRadius: 'var(--radius-pill)',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8
  };
  const variants = {
    primary: {
      background: 'var(--color-blue-400)',
      color: 'var(--text-heading)'
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-heading)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-heading)',
      borderColor: 'var(--border-default)'
    },
    text: {
      background: 'transparent',
      color: 'var(--text-link)',
      padding: '4px 2px'
    }
  };
  return React.createElement('button', {
    type,
    disabled,
    onClick,
    style: {
      ...base,
      ...variants[variant]
    },
    onMouseEnter: e => {
      if (disabled) return;
      if (variant === 'primary') e.currentTarget.style.background = 'var(--color-blue-500)';
      if (variant === 'secondary' || variant === 'ghost') e.currentTarget.style.background = 'var(--surface-page-alt)';
      if (variant === 'text') e.currentTarget.style.color = 'var(--text-link-hover)';
    },
    onMouseLeave: e => {
      if (disabled) return;
      if (variant === 'primary') e.currentTarget.style.background = 'var(--color-blue-400)';
      if (variant === 'secondary') e.currentTarget.style.background = 'var(--surface-card)';
      if (variant === 'ghost') e.currentTarget.style.background = 'transparent';
      if (variant === 'text') e.currentTarget.style.color = 'var(--text-link)';
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
const tones = {
  primary: {
    bg: 'var(--surface-primary-tint)',
    fg: 'var(--color-blue-700)'
  },
  terracotta: {
    bg: 'var(--accent-terracotta-soft)',
    fg: '#7A4530'
  },
  gold: {
    bg: 'var(--accent-gold-soft)',
    fg: '#7A6438'
  },
  neutral: {
    bg: 'var(--surface-page-alt)',
    fg: 'var(--text-body)'
  }
};
function Badge({
  tone = 'primary',
  children
}) {
  const t = tones[tone] || tones.primary;
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      fontWeight: 'var(--weight-medium)',
      padding: '4px 12px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      letterSpacing: '0.02em'
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove,
  tone = 'neutral'
}) {
  const bg = tone === 'primary' ? 'var(--surface-primary-tint)' : 'var(--surface-page-alt)';
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      padding: '6px 10px 6px 14px',
      borderRadius: 'var(--radius-pill)',
      background: bg,
      color: 'var(--text-heading)',
      border: '1px solid var(--border-default)'
    }
  }, children, onRemove && React.createElement('span', {
    onClick: onRemove,
    style: {
      cursor: 'pointer',
      color: 'var(--text-muted)',
      fontSize: '0.9em',
      lineHeight: 1,
      padding: '0 2px'
    }
  }, '×'));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  tone = 'primary',
  title,
  message,
  onClose
}) {
  const accent = {
    primary: 'var(--color-blue-400)',
    success: 'var(--state-success)',
    error: 'var(--state-error)'
  }[tone] || 'var(--color-blue-400)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: 320,
      padding: '14px 16px',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      borderLeft: `3px solid ${accent}`,
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement('div', {
    style: {
      flex: 1
    }
  }, title && React.createElement('div', {
    style: {
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-heading)',
      fontSize: '0.9375rem',
      marginBottom: 2
    }
  }, title), React.createElement('div', {
    style: {
      color: 'var(--text-body)',
      fontSize: '0.8125rem',
      lineHeight: 'var(--leading-body)'
    }
  }, message)), onClose && React.createElement('span', {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      color: 'var(--text-muted)',
      fontSize: '0.9rem'
    }
  }, '×'));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  children,
  placement = 'top'
}) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: {
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)'
    },
    bottom: {
      top: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)'
    }
  }[placement] || {};
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-block'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && React.createElement('span', {
    style: {
      position: 'absolute',
      ...pos,
      background: 'var(--color-ink)',
      color: 'var(--surface-page)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-md)',
      zIndex: 10
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      color: 'var(--text-heading)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    onClick: () => {
      if (!disabled) onChange && onChange({
        target: {
          checked: !checked
        }
      });
    },
    style: {
      width: 20,
      height: 20,
      borderRadius: '6px',
      border: `1px solid ${checked ? 'var(--color-blue-500)' : 'var(--border-strong)'}`,
      background: checked ? 'var(--color-blue-400)' : 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)'
    }
  }, checked && React.createElement('svg', {
    width: 12,
    height: 10,
    viewBox: '0 0 12 10'
  }, React.createElement('path', {
    d: 'M1 5l3.5 3.5L11 1',
    stroke: 'var(--text-heading)',
    strokeWidth: 1.8,
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  }))), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const wrap = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  fontFamily: 'var(--font-sans)'
};
const labelStyle = {
  fontSize: '0.875rem',
  color: 'var(--text-heading)',
  fontWeight: 'var(--weight-medium)'
};
function Input({
  label,
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  type = 'text'
}) {
  const [focused, setFocused] = React.useState(false);
  const border = error ? 'var(--state-error)' : focused ? 'var(--focus-ring)' : 'var(--border-default)';
  return React.createElement('label', {
    style: wrap
  }, label && React.createElement('span', {
    style: labelStyle
  }, label), React.createElement('input', {
    type,
    placeholder,
    value,
    disabled,
    onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '1rem',
      color: 'var(--text-heading)',
      padding: '10px 14px',
      borderRadius: 'var(--radius-sm)',
      border: `1px solid ${border}`,
      background: disabled ? 'var(--surface-page-alt)' : 'var(--surface-card)',
      outline: 'none',
      transition: 'border-color var(--duration-fast) var(--ease-standard)'
    }
  }), error && React.createElement('span', {
    style: {
      fontSize: '0.75rem',
      color: 'var(--state-error)'
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  name,
  checked = false,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      color: 'var(--text-heading)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    onClick: () => {
      if (!disabled) onChange && onChange({
        target: {
          checked: true
        }
      });
    },
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      border: `1px solid ${checked ? 'var(--color-blue-500)' : 'var(--border-strong)'}`,
      background: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, checked && React.createElement('span', {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--color-blue-400)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)'
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: '0.875rem',
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-heading)'
    }
  }, label), React.createElement('div', {
    style: {
      position: 'relative'
    }
  }, React.createElement('select', {
    value,
    onChange,
    disabled,
    style: {
      width: '100%',
      appearance: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: '1rem',
      color: 'var(--text-heading)',
      padding: '10px 36px 10px 14px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--border-default)',
      background: disabled ? 'var(--surface-page-alt)' : 'var(--surface-card)',
      outline: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }, options.map((o, i) => React.createElement('option', {
    key: i,
    value: o.value ?? o
  }, o.label ?? o))), React.createElement('svg', {
    width: 12,
    height: 8,
    viewBox: '0 0 12 8',
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    }
  }, React.createElement('path', {
    d: 'M1 1l5 5 5-5',
    stroke: 'var(--text-muted)',
    strokeWidth: 1.6,
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      color: 'var(--text-heading)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    onClick: () => {
      if (!disabled) onChange && onChange({
        target: {
          checked: !checked
        }
      });
    },
    style: {
      width: 40,
      height: 22,
      borderRadius: 'var(--radius-pill)',
      background: checked ? 'var(--color-blue-400)' : 'var(--color-line)',
      position: 'relative',
      flexShrink: 0,
      transition: 'background var(--duration-base) var(--ease-standard)'
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 20 : 2,
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--duration-base) var(--ease-standard)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  activeKey,
  onChange
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      borderBottom: '1px solid var(--border-default)',
      fontFamily: 'var(--font-sans)'
    }
  }, tabs.map(t => {
    const active = t.key === activeKey;
    return React.createElement('div', {
      key: t.key,
      onClick: () => onChange && onChange(t.key),
      style: {
        padding: '12px 2px',
        cursor: 'pointer',
        fontSize: '0.9375rem',
        fontWeight: 'var(--weight-medium)',
        color: active ? 'var(--text-heading)' : 'var(--text-muted)',
        borderBottom: active ? '2px solid var(--color-blue-400)' : '2px solid transparent',
        marginBottom: '-1px',
        transition: 'color var(--duration-fast) var(--ease-standard)'
      }
    }, t.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function Card({
  children,
  title,
  footer,
  elevated = false,
  style
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: elevated ? 'none' : '1px solid var(--border-default)',
      boxShadow: elevated ? 'var(--shadow-md)' : 'none',
      padding: 'var(--space-6)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, title && React.createElement('div', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h4)',
      color: 'var(--text-heading)',
      marginBottom: 'var(--space-3)'
    }
  }, title), React.createElement('div', {
    style: {
      color: 'var(--text-body)',
      lineHeight: 'var(--leading-body)'
    }
  }, children), footer && React.createElement('div', {
    style: {
      marginTop: 'var(--space-4)',
      paddingTop: 'var(--space-4)',
      borderTop: '1px solid var(--border-default)'
    }
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose,
  actions
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(43,54,72,0.35)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    },
    onClick: onClose
  }, React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      padding: 'var(--space-6)',
      width: 400,
      maxWidth: '90vw',
      fontFamily: 'var(--font-sans)'
    },
    onClick: e => e.stopPropagation()
  }, title && React.createElement('div', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h3)',
      color: 'var(--text-heading)',
      marginBottom: 'var(--space-4)'
    }
  }, title), React.createElement('div', {
    style: {
      color: 'var(--text-body)',
      lineHeight: 'var(--leading-body)'
    }
  }, children), actions && React.createElement('div', {
    style: {
      marginTop: 'var(--space-5)',
      display: 'flex',
      gap: 'var(--space-3)',
      justifyContent: 'flex-end'
    }
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Dialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/corporate-site/CompanyScreen.jsx
try { (() => {
function CompanyScreen({
  onNav
}) {
  const {
    Card,
    Badge
  } = window.LienDesignSystem_caf7e1;
  const rows = [['会社名', '合同会社Lien\'S'], ['代表者', '代表　林田 翔太郎'], ['事業内容', '経営者同士の紹介・マッチングサービス「Lien」の企画・運営'], ['設立', '2023年'], ['資本金', '1,000,000円']];
  return React.createElement('div', {}, React.createElement('section', {
    style: {
      padding: '72px 48px 40px',
      background: 'var(--surface-page)',
      textAlign: 'center'
    }
  }, React.createElement(Badge, {
    tone: 'primary'
  }, 'Company'), React.createElement('h1', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h1)',
      color: 'var(--text-heading)',
      margin: '20px 0 12px'
    }
  }, '会社概要')), React.createElement('section', {
    style: {
      padding: '0 48px 48px',
      maxWidth: 760,
      margin: '0 auto',
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement(Card, {
    title: '代表挨拶'
  }, React.createElement('p', {
    style: {
      lineHeight: 'var(--leading-body)'
    }
  }, 'Lienとは、フランス語で「つながり」「絆」を意味する言葉です。'), React.createElement('p', {
    style: {
      lineHeight: 'var(--leading-body)',
      marginTop: 12
    }
  }, 'これまで多くの経営者の方々とのご縁をいただく中で、事業を発展させる出会いや投資のつながりが、経営における大きな力になることを実感してまいりました。同時に、その出会いにたどり着くまでには、時間や資金、人脈といった限られたリソースの中で苦労されている経営者様が数多くいらっしゃることも見てまいりました。'), React.createElement('p', {
    style: {
      lineHeight: 'var(--leading-body)',
      marginTop: 12
    }
  }, 'Lienは、そうした課題をお持ちの経営者様に、価値あるつながりをお届けするために設立したサービスです。これまで数多くの経営者様とお会いする中で培ってきたご縁とネットワークを活かし、一つひとつの紹介に真摯に向き合ってまいります。'), React.createElement('p', {
    style: {
      lineHeight: 'var(--leading-body)',
      marginTop: 12
    }
  }, 'より良いつながりが、より良い未来を拓く。その想いを胸に、これからも経営者の皆さまに寄り添ってまいります。'), React.createElement('p', {
    style: {
      marginTop: 16,
      fontSize: '0.875rem',
      color: 'var(--text-muted)'
    }
  }, '合同会社Lien\'S'), React.createElement('p', {
    style: {
      fontSize: '0.875rem',
      color: 'var(--text-muted)'
    }
  }, '代表　林田翔太郎'))), React.createElement('section', {
    style: {
      padding: '0 48px 80px',
      maxWidth: 760,
      margin: '0 auto'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: '1.125rem',
      color: 'var(--text-heading)',
      marginBottom: 16,
      paddingBottom: 12,
      borderBottom: '2px solid var(--color-blue-400)'
    }
  }, 'COMPANY PROFILE'), React.createElement('table', {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem'
    }
  }, React.createElement('tbody', {}, rows.map(([k, v]) => React.createElement('tr', {
    key: k,
    style: {
      borderBottom: '1px solid var(--border-default)'
    }
  }, React.createElement('td', {
    style: {
      padding: '16px 0',
      width: 160,
      color: 'var(--text-muted)',
      verticalAlign: 'top'
    }
  }, k), React.createElement('td', {
    style: {
      padding: '16px 0',
      color: 'var(--text-heading)'
    }
  }, v)))))));
}
window.CompanyScreen = CompanyScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/corporate-site/CompanyScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/corporate-site/ContactScreen.jsx
try { (() => {
function ContactScreen() {
  const {
    Button,
    Badge
  } = window.LienDesignSystem_caf7e1;
  return React.createElement('div', {}, React.createElement('section', {
    style: {
      padding: '72px 48px 96px',
      background: 'var(--surface-page)',
      textAlign: 'center'
    }
  }, React.createElement(Badge, {
    tone: 'primary'
  }, 'Contact'), React.createElement('h1', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h1)',
      color: 'var(--text-heading)',
      margin: '20px 0 12px'
    }
  }, 'お問い合わせ'), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-body)',
      maxWidth: 520,
      margin: '0 auto 8px',
      lineHeight: 'var(--leading-body)'
    }
  }, 'ご相談内容をお伺いのうえ、代表が直接ご面談いたします。'), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-muted)',
      maxWidth: 520,
      margin: '0 auto 40px',
      fontSize: '0.9375rem',
      lineHeight: 'var(--leading-body)'
    }
  }, 'まずはつながれる業種を相談したいだけでも構いません。'), React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    onClick: () => window.open('https://timerex.net/s/mirarch.hayashida_9d6c/dba6187b', '_blank')
  }, '日程調整はこちら')));
}
window.ContactScreen = ContactScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/corporate-site/ContactScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/corporate-site/HomeScreen.jsx
try { (() => {
function HomeScreen({
  onNav
}) {
  const {
    Button,
    Card,
    Badge
  } = window.LienDesignSystem_caf7e1;
  const steps = [['01', 'ご相談', 'まずは経営課題やご希望のご縁について、代表がじっくりお伺いします。'], ['02', 'ご紹介', '蓄積したネットワークの中から、本当に意味のある出会いだけを厳選してご紹介します。'], ['03', '継続サポート', 'ご紹介後の関係構築も、必要に応じてサポートいたします。']];
  return React.createElement('div', {}, React.createElement('section', {
    style: {
      padding: '96px 48px 80px',
      textAlign: 'center',
      background: 'var(--surface-page)'
    }
  }, React.createElement(Badge, {
    tone: 'terracotta'
  }, '経営者向け紹介サービス'), React.createElement('h1', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-display)',
      color: 'var(--text-heading)',
      lineHeight: 'var(--leading-display)',
      margin: '24px auto 16px',
      maxWidth: 720,
      letterSpacing: 'var(--tracking-heading)'
    }
  }, '縁をつなぐ、経営の力に。'), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-body-lg)',
      color: 'var(--text-body)',
      maxWidth: 560,
      margin: '0 auto 32px',
      lineHeight: 'var(--leading-body)'
    }
  }, '「Lien」は、経営者同士を紹介・マッチングする紹介サービスです。誠実な紹介を通じて、事業に本当に必要なご縁をおつなぎします。'), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center'
    }
  }, React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    onClick: () => onNav('service')
  }, 'Lienについて詳しく'))), React.createElement('section', {
    style: {
      padding: '80px 48px',
      background: 'var(--surface-page-alt)'
    }
  }, React.createElement('h2', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h2)',
      color: 'var(--text-heading)',
      textAlign: 'center',
      marginBottom: 48
    }
  }, 'ご利用の流れ'), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 32,
      maxWidth: 1120,
      margin: '0 auto'
    }
  }, steps.map(([n, t, d]) => React.createElement(Card, {
    key: n,
    elevated: true,
    style: {
      flex: 1
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: '1.5rem',
      color: 'var(--color-blue-600)',
      marginBottom: 8
    }
  }, n), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-heading)',
      marginBottom: 8,
      fontSize: '1.0625rem'
    }
  }, t), React.createElement('div', {
    style: {
      fontSize: '0.9375rem'
    }
  }, d))))), React.createElement('section', {
    style: {
      padding: '64px 48px',
      background: 'var(--color-blue-100)',
      textAlign: 'center'
    }
  }, React.createElement('h2', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h3)',
      color: 'var(--text-heading)',
      marginBottom: 16
    }
  }, '面談のご相談・日程調整はこちら'), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-body)',
      maxWidth: 480,
      margin: '0 auto 24px',
      fontSize: '0.9375rem',
      lineHeight: 'var(--leading-body)',
      whiteSpace: 'normal'
    }
  }, 'まずはつながれる業種を相談したいだけでも構いません。'), React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    onClick: () => window.open('https://timerex.net/s/mirarch.hayashida_9d6c/dba6187b', '_blank')
  }, '日程調整はこちら')));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/corporate-site/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/corporate-site/ServiceScreen.jsx
try { (() => {
function ServiceScreen({
  onNav
}) {
  const {
    Card,
    Tabs,
    Badge
  } = window.LienDesignSystem_caf7e1;
  const [tab, setTab] = React.useState('overview');
  return React.createElement('div', {}, React.createElement('section', {
    style: {
      padding: '72px 48px 40px',
      background: 'var(--surface-page)',
      textAlign: 'center'
    }
  }, React.createElement(Badge, {
    tone: 'primary'
  }, 'Service'), React.createElement('h1', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h1)',
      color: 'var(--text-heading)',
      margin: '20px 0 12px'
    }
  }, 'Lienとは'), React.createElement('p', {
    style: {
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-body)',
      maxWidth: 560,
      margin: '0 auto',
      lineHeight: 'var(--leading-body)',
      whiteSpace: 'normal'
    }
  }, '経営者同士の「本当に意味のある出会い」だけを、誠実に取り次ぐ紹介サービスです。')), React.createElement('section', {
    style: {
      padding: '0 48px',
      maxWidth: 1120,
      margin: '0 auto'
    }
  }, React.createElement(Tabs, {
    tabs: [{
      key: 'overview',
      label: 'サービス概要'
    }, {
      key: 'faq',
      label: 'よくあるご質問'
    }],
    activeKey: tab,
    onChange: setTab
  })), tab === 'overview' && React.createElement('section', {
    style: {
      padding: '48px',
      maxWidth: 900,
      margin: '0 auto',
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-body)',
      lineHeight: 'var(--leading-body)'
    }
  }, React.createElement('p', {}, 'Lienは、案件の受発注・事業提携・業務委託・資本提携など、経営者同士のあらゆる「ご縁」を対象にした紹介サービスです。単なるマッチングサービスではなく、専任の担当者が一社ずつ丁寧にヒアリングを行い、双方にとって意味のある紹介だけを行います。'), React.createElement('p', {}, '売り込みのための紹介ではなく、長期的な信頼関係を前提としたご紹介を大切にしています。'), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-h4)',
      color: 'var(--text-heading)',
      marginTop: 32,
      marginBottom: 12
    }
  }, 'こんなお悩みはありませんか？'), React.createElement('p', {}, 'つながりたい経営者様がいるのに、なかなか接点をつくれない。交流会や異業種交流の場に参加しても、時間ばかりかかって本当に意味のある出会いにつながらない。そうした経営者様のお役に立てるのがLienです。限られた時間の中で、本当に必要なご縁だけに出会っていただけるよう、専任の担当者が一社ずつ丁寧にご紹介します。')), tab === 'faq' && React.createElement('section', {
    style: {
      padding: '48px',
      maxWidth: 900,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, [['どんな企業が対象ですか？', '法人の決裁者につながりたいBtoB事業者様との相性が良いサービスです。事前に事業内容やエリア、企業様が抱える課題を把握したうえでアポイントを設定したいという企業様を対象としています。'], ['紹介料はかかりますか？', 'プランに応じた月額のご利用料をいただいております。詳細はお問い合わせください。']].map(([q, a]) => React.createElement(Card, {
    key: q
  }, React.createElement('div', {
    style: {
      fontWeight: 'var(--weight-medium)',
      color: 'var(--text-heading)',
      marginBottom: 6
    }
  }, 'Q. ' + q), React.createElement('div', {
    style: {
      fontSize: '0.9375rem'
    }
  }, 'A. ' + a)))));
}
window.ServiceScreen = ServiceScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/corporate-site/ServiceScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/corporate-site/Shared.jsx
try { (() => {
function Header({
  page,
  onNav
}) {
  const links = [['home', 'ホーム'], ['service', 'Lienとは'], ['company', '会社概要'], ['contact', 'お問い合わせ']];
  return React.createElement('header', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 48px',
      background: 'var(--surface-page)',
      borderBottom: '1px solid var(--border-default)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }
  }, React.createElement('img', {
    src: '../../assets/logo.png',
    style: {
      height: 80,
      cursor: 'pointer'
    },
    onClick: () => onNav('home')
  }), React.createElement('nav', {
    style: {
      display: 'flex',
      gap: 36
    }
  }, links.map(([key, label]) => React.createElement('span', {
    key,
    onClick: () => onNav(key),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      cursor: 'pointer',
      color: page === key ? 'var(--text-heading)' : 'var(--text-body)',
      borderBottom: page === key ? '2px solid var(--color-blue-400)' : '2px solid transparent',
      paddingBottom: 4
    }
  }, label))));
}
function Footer() {
  return React.createElement('footer', {
    style: {
      padding: '48px',
      background: 'var(--surface-page-alt)',
      borderTop: '1px solid var(--border-default)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      fontFamily: 'var(--font-sans)'
    }
  }, React.createElement('div', {}, React.createElement('img', {
    src: '../../assets/logo.png',
    style: {
      height: 72,
      marginBottom: 8
    }
  }), React.createElement('div', {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--text-muted)'
    }
  }, '合同会社 Lien\'S')), React.createElement('div', {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--text-muted)'
    }
  }, '© 2026 Lien\'S LLC. All rights reserved.'));
}
Object.assign(window, {
  Header,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/corporate-site/Shared.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

})();
