// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// jsdom 16 (bundled with react-scripts 5) lacks these; react-router 7 needs them.
Object.assign(global, { TextDecoder, TextEncoder });
