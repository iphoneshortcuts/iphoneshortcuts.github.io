# iphoneshortcuts

A planner for the iPhone Action button.

**Use it: https://iphoneshortcuts.github.io**

- Pick what you do often, and whether you use one hand, wear gloves or drive
- Get ranked ideas, with the reason for each one
- See setup steps for built-in choices and for shortcuts you can build
- Copy the steps as text
- Answers are saved in your browser only

## Limits

- **No steps have been confirmed on a device yet.** The page says so next to every set of steps.
- Built-in choices come from [Apple's iPhone User Guide for iOS 18](https://support.apple.com/en-md/guide/iphone/iphe89d61d66/18/ios). Names and menus can differ on other versions.
- The ranking is a simple points score, and the tap counts in it are estimates.

If you try a set of steps, open an issue with your iPhone model, iOS version and what you saw.

## Develop

```sh
npm test        # needs Node 20 or later
npm start       # http://localhost:8000
```

The options and the scoring are in `core.js`.

## License

MIT. Independent project, not affiliated with Apple.
