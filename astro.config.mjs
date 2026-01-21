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
						{ label: 'Web', slug: 'usage/web' },
						{ label: 'IDE', slug: 'usage/ide' },
						{ label: 'Zen', slug: 'usage/zen' },
						{ label: '分享', slug: 'usage/share' },
						{ label: 'GitHub集成', slug: 'usage/github' },
						{ label: 'GitLab集成', slug: 'usage/gitlab' },
					],
				},
				{
					label: '配置选项',
					items: [
						{ label: '基础配置', slug: 'config' },
						{ label: '提供商', slug: 'providers' },
						{ label: '网络', slug: 'network' },
						{ label: '企业版', slug: 'enterprise' },
						{ label: '故障排除', slug: 'troubleshooting' },
					],
				},
				{
					label: '高级配置',
					items: [
						{ label: '工具', slug: 'configure/tools' },
						{ label: '规则', slug: 'configure/rules' },
						{ label: '代理', slug: 'configure/agents' },
						{ label: '模型', slug: 'configure/models' },
						{ label: '主题', slug: 'configure/themes' },
						{ label: '快捷键', slug: 'configure/keybinds' },
						{ label: '命令', slug: 'configure/commands' },
					],
				},
				{
					label: '开发',
					items: [
						{ label: 'SDK', slug: 'develop/sdk' },
						{ label: '服务器', slug: 'develop/server' },
						{ label: '插件', slug: 'develop/plugins' },
						{ label: '生态系统', slug: 'develop/ecosystem' },
					],
				},
			],
			customCss: ['./src/styles/custom.css'],
		}),
	],
});