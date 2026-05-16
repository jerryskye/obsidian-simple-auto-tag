import {Editor, MarkdownView, MetadataCache, Plugin} from 'obsidian';
import {DEFAULT_SETTINGS, SimpleAutoTagPluginSettings, SimpleAutoTagSettingTab} from "./settings";

export default class SimpleAutoTagPlugin extends Plugin {
	settings: SimpleAutoTagPluginSettings;

	async onload() {
		await this.loadSettings();
		this.addSettingTab(new SimpleAutoTagSettingTab(this.app, this));

		this.addCommand({
			id: 'auto-tag',
			name: 'Auto add tags',
			editorCallback: (editor: Editor, view: MarkdownView) => {
				const file = view.file;
				if (file) {
					void this.app.vault.process(file, (data) => this.processFile(data));
				}
			},
		})
	}

	processFile(data: string): string {
		const tags = this.fetchTags();
		if (tags.length < 1) {
			return data;
		}

		return data.replaceAll(this.regexForTagWords(tags), '#$&');
	}

	fetchTags(): string[] {
		const metadataCache = this.app.metadataCache as MetadataCache & {
			getTags(): Record<string, number>;
		};
		return Object.keys(metadataCache.getTags());
	}

	regexForTagWords(tags: string[]): RegExp {
		const pattern = tags.map((tag) => tag.slice(1)).join('|');
		return new RegExp(`(?<!#)(${pattern})(?!\\w)`, this.settings.ignoreCase ? 'gi' : 'g');
	}

	onunload() {
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData() as Partial<SimpleAutoTagPluginSettings>);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
