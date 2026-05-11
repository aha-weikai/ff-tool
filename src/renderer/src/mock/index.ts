export const data = [
  { id: 1, title: 'vue template', content: "import { Search } from '@icon-park/react'", el: null },
  { id: 2, title: 'react hooks', content: "import { useState, useEffect } from 'react'" },
  { id: 3, title: 'angular service', content: "import { Injectable } from '@angular/core'" },
  {
    id: 4,
    title: 'javascript promise',
    content: 'const promise = new Promise((resolve, reject) => {})'
  },
  { id: 5, title: 'typescript interface', content: 'interface User { name: string; age: number }' },
  { id: 6, title: 'node.js express', content: "const express = require('express')" },
  { id: 7, title: 'html5 canvas', content: "<canvas id='myCanvas'></canvas>" },
  { id: 8, title: 'css3 flexbox', content: '.container { display: flex; }' },
  { id: 9, title: 'webpack config', content: "const path = require('path')" },
  { id: 10, title: 'jest testing', content: "import { expect, test } from '@jest/globals'" },
  { id: 11, title: 'vuex store', content: "import { createStore } from 'vuex'" }
] as { id: number; title: string; content: string; el: null | HTMLDivElement }[]
