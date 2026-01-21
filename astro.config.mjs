// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://opencode-docs-zh.vercel.app',
	integrations: [
		starlight({
			title: 'OpenCode 中文文档',
			description: '开源AI编码助手的完整中文指南',
			favicon: '/favicon.svg',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/anomalyco/opencode' },
				{ icon: 'discord', label: 'Discord', href: 'https://opencode.ai/discord' }
			],
			expressiveCode: false,
			sidebar: [
				{
					label: '快速开始',
					items: [
						{ label: '介绍', slug: 'index' },
						{ label: '安装', slug: 'installation' },
					],
				},
				{
					label: '使用指南',
					items: [
						{ label: 'TUI', slug: 'usage/tui' },
						{ label: 'CLI', slug: 'usage/cli' },
						{ label: 'Zen', slug: 'usage/zen' },
						{ label: '分享', slug: 'usage/share' },
					],
				},
				{
					label: '配置选项',
					items: [
						{ label: '基础配置', slug: 'config' },
						{ label: '提供商', slug: 'providers' },
					],
				},
				{
					label: '高级配置',
					items: [
						{ label: '工具', slug: 'configure/tools' },
						{ label: '代理', slug: 'configure/agents' },
						{ label: '主题', slug: 'configure/themes' },
						{ label: '快捷键', slug: 'configure/keybinds' },
					],
				},
			],
			customCss: ['./src/styles/custom.css'],
		}),
	],
});