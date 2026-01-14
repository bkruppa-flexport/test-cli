#!/usr/bin/env node

const fs = require('fs')

console.log('hello world')

fs.writeFileSync('hello.txt', 'hello world', {encoding: 'utf8'})