import {Easing} from 'remotion';

export const theme = {
  colors: {
    background: '#05070a',
    space: '#0a0e17',
    earthBlue: '#1a4f8b',
    earthGreen: '#2d6a4f',
    asteroid: '#6b5b4b',
    fire: '#ff6b35',
    fireYellow: '#ffd700',
    white: '#f0f4f8',
    text: '#e8eef5',
    muted: '#8a9bb0',
    danger: '#ff3b3b',
    glow: '#3ecf8e',
  },
  fonts: {
    display: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    body: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  easing: {
    smooth: Easing.inOut(Easing.cubic),
    enter: Easing.out(Easing.cubic),
    exit: Easing.in(Easing.cubic),
    dramatic: Easing.out(Easing.exp),
  },
};
