import { css } from "lit";

/** Shared card styles, leaning on Home Assistant CSS variables for theming. */
export const cardStyles = css`
  ha-card {
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
  }

  .pet-image {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    flex: 0 0 auto;
    background: var(--secondary-background-color);
  }

  .title {
    font-size: 1.2rem;
    font-weight: 500;
    flex: 1 1 auto;
  }

  .error-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--error-color);
    font-size: 0.85rem;
    font-weight: 500;
  }

  .section {
    padding: 4px 16px 16px;
  }

  .section-title {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--secondary-text-color);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin: 8px 0;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
  }

  .stat {
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 10px 12px;
  }

  .stat .value {
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1.2;
  }

  .stat .label {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
  }

  .stat-row {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 16px;
  }

  .today-summary {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
    text-align: left;
  }

  .today-summary b {
    color: var(--primary-text-color);
    font-weight: 600;
  }

  .today-summary .muted {
    opacity: 0.7;
  }

  .feed-row {
    display: flex;
    align-items: stretch;
    gap: 8px;
  }

  .stepper {
    display: flex;
    align-items: center;
    gap: 4px;
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 4px;
    flex: 0 0 auto;
  }

  .stepper-button {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: none;
    background: var(--card-background-color, var(--primary-background-color));
    color: var(--primary-text-color);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .stepper-button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .stepper-value {
    min-width: 36px;
    text-align: center;
    font-size: 1.1rem;
    font-weight: 600;
  }

  .stepper-unit {
    font-size: 0.8rem;
    font-weight: 400;
    color: var(--secondary-text-color);
    margin-left: 1px;
  }

  .feed-button {
    flex: 1 1 auto;
    box-sizing: border-box;
    padding: 14px;
    font-size: 1rem;
    font-weight: 500;
    color: var(--text-primary-color, #fff);
    background: var(--primary-color);
    border: none;
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .feed-button:hover {
    opacity: 0.9;
  }

  .feed-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .schedule-row {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 8px 0;
    border-bottom: 1px solid var(--divider-color);
    flex-wrap: nowrap;
  }

  .schedule-row:last-of-type {
    border-bottom: none;
  }

  .schedule-row.row-disabled .days,
  .schedule-row.row-disabled input {
    opacity: 0.4;
  }

  .toggle-enabled {
    color: var(--secondary-text-color);
    flex: 0 0 auto;
  }

  .toggle-enabled.on {
    color: var(--primary-color);
  }

  .schedule-row .icon-button:not(.toggle-enabled) {
    margin-left: auto;
  }

  .schedule-row input[type="time"],
  .schedule-row input[type="number"] {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 5px 6px;
    font-size: 0.85rem;
    flex: 0 0 auto;
  }

  .schedule-row input[type="number"] {
    width: 42px;
  }

  .icon-button {
    background: transparent;
    border: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    padding: 2px;
    display: inline-flex;
    flex: 0 0 auto;
  }

  .row-actions {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }

  .secondary-button {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    border: none;
    border-radius: 8px;
    padding: 8px 14px;
    cursor: pointer;
    font-size: 0.9rem;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .secondary-button:disabled {
    cursor: default;
  }

  .save-saved {
    background: var(--success-color, #43a047);
    color: var(--text-primary-color, #fff);
  }

  .save-error {
    background: var(--error-color, #db4437);
    color: var(--text-primary-color, #fff);
  }

  .save-saving ha-icon {
    animation: aqara-spin 1s linear infinite;
  }

  @keyframes aqara-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .settings-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 16px;
    align-items: center;
  }

  .settings-grid .setting-label {
    font-size: 0.9rem;
  }

  details > summary {
    cursor: pointer;
    color: var(--secondary-text-color);
    font-size: 0.95rem;
    padding: 8px 0;
    user-select: none;
  }

  .warning {
    color: var(--warning-color);
    font-size: 0.85rem;
    padding: 8px 16px;
  }
`;
