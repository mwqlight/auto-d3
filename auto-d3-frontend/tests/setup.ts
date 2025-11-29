import { vi } from 'vitest'
import { config } from '@vue/test-utils'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// Mock Element Plus组件
vi.mock('element-plus', async () => {
  const actual = await vi.importActual('element-plus')
  return {
    ...actual,
    ElMessage: vi.fn(),
    ElMessageBox: {
      confirm: vi.fn().mockResolvedValue(true)
    },
    ElTable: {
      name: 'ElTable',
      template: '<table><slot /></table>'
    },
    ElTableColumn: {
      name: 'ElTableColumn',
      template: '<td><slot :row="{}" /></td>',
      props: ['prop', 'label', 'width']
    },
    ElCard: {
      name: 'ElCard',
      template: '<div><slot /><slot name="header" /></div>'
    },
    ElButton: {
      name: 'ElButton',
      template: '<button><slot /></button>'
    },
    ElInput: {
      name: 'ElInput',
      template: '<input />'
    },
    ElDialog: {
      name: 'ElDialog',
      template: '<div><slot /><slot name="footer" /></div>',
      props: ['modelValue', 'title']
    },
    ElForm: {
      name: 'ElForm',
      template: '<form><slot /></form>',
      props: ['model', 'rules']
    },
    ElFormItem: {
      name: 'ElFormItem',
      template: '<div><slot /></div>',
      props: ['label', 'prop']
    },
    ElSelect: {
      name: 'ElSelect',
      template: '<select><slot /></select>',
      props: ['modelValue']
    },
    ElOption: {
      name: 'ElOption',
      template: '<option><slot /></option>',
      props: ['label', 'value']
    },
    ElTag: {
      name: 'ElTag',
      template: '<span><slot /></span>',
      props: ['type']
    },
    ElPagination: {
      name: 'ElPagination',
      template: '<div>Pagination</div>',
      props: ['currentPage', 'pageSize', 'total']
    }
  }
})

// 设置全局属性
config.global.mocks = {
  $t: (key: string) => key
}

// 设置全局provide
config.global.provide = {
  // 可以在这里添加全局provide
}

// 设置全局组件
config.global.components = {
  ...ElementPlusIconsVue
}

// 设置全局插件
config.global.plugins = [
  // 可以在这里添加全局插件
]

export {}