# Task 3 · Temperature Converter Website

**Track:** Web Development & Designing · **Level 1, Task 3**
**Tech stack:** HTML5, CSS3, Vanilla JavaScript
**Live demo:** https://akhdansh1.github.io/OIBSIP/WebDev-L1-TemperatureConverter/

An interactive tool that converts a temperature between **Celsius, Fahrenheit and Kelvin**, validates the input as you type, and refuses values below absolute zero.

![Result view](screenshots/result.png)

## Feature checklist

| Requirement | How it is met |
| --- | --- |
| Numeric input that rejects non-numeric text with an error | Text field checked against a number pattern on every keystroke; "abc" or "12a" shows a clear error under the field |
| Input unit selector | Three radio buttons styled as a segmented control: Celsius, Fahrenheit, Kelvin |
| All output units shown | The result lists Celsius, Fahrenheit and Kelvin at once and marks which one you typed |
| Convert button | Conversion runs when you click **Convert** (or press Enter) |
| Result display with unit labels | Each value has its label and unit symbol (°C, °F, K), rounded to 2 decimals |
| Absolute zero handling | Values below −273.15 °C, −459.67 °F or 0 K show a friendly message instead of a result |
| Clean, centred layout with clear labels | Single centred card with labelled fields |

## Formulas

```
°F = °C × 9/5 + 32
°C = (°F − 32) × 5/9
K  = °C + 273.15
```

Every input is first converted to Celsius, then to the other two units.

## Extra touches

- Accepts `36.6`, `-12`, `+4`, `.5`, a comma decimal (`36,6`) and a typed minus sign `−`.
- A colour scale from −50 °C to 150 °C places the result next to familiar points: −40° (where °C equals °F), water freezing, body temperature and water boiling.
- If you edit the value or unit after converting, the old result fades and asks you to press Convert again, so a stale result is never mistaken for a new one.
- Errors are announced to screen readers (`role="alert"`), and the field is marked `aria-invalid`.

## Test cases

| Input | Unit | Result |
| --- | --- | --- |
| 100 | °C | 212 °F, 373.15 K |
| 98.6 | °F | 37 °C, 310.15 K |
| −40 | °F | −40 °C, 233.15 K |
| 0 | K | −273.15 °C, −459.67 °F |
| −300 | °C | Error: below absolute zero |
| −1 | K | Error: below absolute zero |
| abc | any | Error: not a number |
| (empty) | any | Error: enter a temperature |

## Project structure

```
WebDev-L1-TemperatureConverter/
├── index.html
├── style.css
├── script.js
├── assets/fonts/     self-hosted Space Grotesk (Google Fonts)
└── screenshots/
```

## How to run

Open `index.html` in a browser. Nothing to install.

## Screenshots

| Empty | Not a number | Below absolute zero | Mobile |
| --- | --- | --- | --- |
| ![Empty state](screenshots/empty.png) | ![Non-numeric input error](screenshots/error-not-a-number.png) | ![Absolute zero error](screenshots/error-absolute-zero.png) | ![Mobile view](screenshots/mobile.png) |
