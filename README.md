# Crypto Trading Journal

Store trades locally, review performance and export a CSV file.

## Usage
```bash
npm start -- add BTCUSDT long 65000 66000 0.01
npm start -- list
npm start -- stats
npm start -- export
```
Arguments: `add <symbol> <long|short> <entry> <exit> <quantity>`. PnL is gross price-difference PnL and excludes fees, funding and slippage.
