# Contributing to Professional Lower Third System

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## How to Contribute

### Reporting Bugs
- Check if the issue already exists in the [Issues](https://github.com/yourusername/professional-lower-third-system/issues) section
- Provide a clear description of the bug
- Include steps to reproduce
- Specify your environment (OS, browser, Node.js version)

### Suggesting Features
- Open a new issue with the label `enhancement`
- Describe the feature and its use case
- Explain why it would be useful for the community

### Pull Requests
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages
6. Push to your fork
7. Open a Pull Request against the `main` branch

## Development Setup

```bash
npm install
npm run dev
```

## Code Style
- Use consistent indentation (2 spaces)
- Follow existing code patterns
- Add comments for complex logic
- Keep functions focused and small

## Translation Contributions
To add a new language:
1. Edit `public/assets/i18n.js`
2. Add a new key under `I18N.translations`
3. Translate all strings from the English version
4. Test in the UI
5. Submit a PR

## Questions?
Feel free to open an issue or reach out to the maintainers.
