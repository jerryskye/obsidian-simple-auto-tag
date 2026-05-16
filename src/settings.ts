import {App, PluginSettingTab, Setting} from "obsidian";
import SimpleAutoTagPlugin from "./main";

export interface SimpleAutoTagPluginSettings {
	ignoreCase: boolean;
}

export const DEFAULT_SETTINGS: SimpleAutoTagPluginSettings = {
	ignoreCase: true
}

export class SimpleAutoTagSettingTab extends PluginSettingTab {
	plugin: SimpleAutoTagPlugin;

	constructor(app: App, plugin: SimpleAutoTagPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const {containerEl} = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Ignore case')
			.setDesc('Tags are case-insensitive so this setting is on by default. Uncheck it to only match the words that are exactly like how they show up in the tags view.')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.ignoreCase)
				.onChange(async (value) => {
					this.plugin.settings.ignoreCase = value;
					await this.plugin.saveSettings();
					this.display();
				}));
	}
}
