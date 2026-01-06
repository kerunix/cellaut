import antfu from '@antfu/eslint-config';

export default antfu({
  vue: {
    overrides: {
      'vue/operator-linebreak': ['error', 'before'],
      'vue/max-attributes-per-line': [1],
    },
  },
  stylistic: {
    semi: true,
    overrides: {
      'style/semi': 'error',
    },
  },
});
