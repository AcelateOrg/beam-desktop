package tray

import (
	"fmt"
	"sync"
	"sync/atomic"

	"fyne.io/systray"
	"beam-app/internal/platform"
	"beam-bridge/core/types"
)

type beamTray struct {
	config     Config
	mu         sync.Mutex
	ready      bool
	quitting   atomic.Bool
	lang       string
	lastStatus types.VPNStatus
	statusItem *systray.MenuItem
	openItem   *systray.MenuItem
	vpnItem    *systray.MenuItem
	gpuItem    *systray.MenuItem
	quitItem   *systray.MenuItem
}

type trayStrings struct {
	initializing     string
	statusTooltip    string
	openTitle        string
	openTooltip      string
	vpnTooltip       string
	gpuEnableTitle   string
	gpuEnableTip     string
	gpuDisableTitle  string
	gpuDisableTip    string
	quitTitle        string
	quitTooltip      string
	connecting       string
	connectingTip    string
	connectingAct    string
	connectingActTip string
	disconnecting    string
	disconnectingTip string
	disconnectingAct string
	disconnectingAT  string
	connected        string
	connectedTip     string
	noInternet       string
	noInternetTip    string
	disableVPN       string
	disableVPNTip    string
	disconnected     string
	disconnectedTip  string
	enableVPN        string
	enableVPNTip     string
}

var trayCatalog = map[string]trayStrings{
	"sr": {
		initializing:     "Покретање...",
		statusTooltip:    "Тренутно стање VPN-а",
		openTitle:        "Отвори Прдим",
		openTooltip:      "Прикажи прозор апликације Прдим",
		vpnTooltip:       "Брза контрола VPN-а",
		gpuEnableTitle:   "Поново покрени са GPU убрзањем",
		gpuEnableTip:     "Поново исцртавај прозор Прдима на GPU-у",
		gpuDisableTitle:  "Црн прозор? Покрени без GPU-а",
		gpuDisableTip:    "Исцртавај прозор Прдима софтверски",
		quitTitle:        "Изађи",
		quitTooltip:      "Затвори Прдим",
		connecting:       "VPN: повезивање...",
		connectingTip:    "Повезивање",
		connectingAct:    "Повезивање...",
		connectingActTip: "Сачекајте док се веза не успостави",
		disconnecting:    "VPN: прекидање...",
		disconnectingTip: "Прекидање",
		disconnectingAct: "Прекидање...",
		disconnectingAT:  "Сачекајте док се веза не прекине",
		connected:        "VPN: повезано",
		connectedTip:     "Повезано",
		noInternet:       "VPN: нема интернета",
		noInternetTip:    "Повезано, али нема интернета",
		disableVPN:       "Искључи VPN",
		disableVPNTip:    "Искључи VPN у Прдиму",
		disconnected:     "VPN: није повезано",
		disconnectedTip:  "Није повезано",
		enableVPN:        "Укључи VPN",
		enableVPNTip:     "Укључи VPN у Прдиму",
	},
	"en": {
		initializing:     "Initializing...",
		statusTooltip:    "Current VPN status",
		openTitle:        "Open " + platform.DisplayName,
		openTooltip:      "Show the " + platform.DisplayName + " window",
		vpnTooltip:       "Quick VPN control",
		gpuEnableTitle:   "Restart with GPU acceleration",
		gpuEnableTip:     "Render the " + platform.DisplayName + " window on the GPU again",
		gpuDisableTitle:  "Black window? Restart without GPU",
		gpuDisableTip:    "Render the " + platform.DisplayName + " window in software",
		quitTitle:        "Quit",
		quitTooltip:      "Close " + platform.DisplayName,
		connecting:       "VPN: connecting...",
		connectingTip:    "Connecting",
		connectingAct:    "Connecting...",
		connectingActTip: "Wait until the connection is established",
		disconnecting:    "VPN: disconnecting...",
		disconnectingTip: "Disconnecting",
		disconnectingAct: "Disconnecting...",
		disconnectingAT:  "Wait until the disconnect finishes",
		connected:        "VPN: connected",
		connectedTip:     "Connected",
		noInternet:       "VPN: no internet",
		noInternetTip:    "Connected, but no internet",
		disableVPN:       "Disable VPN",
		disableVPNTip:    "Disable the VPN in " + platform.DisplayName,
		disconnected:     "VPN: disconnected",
		disconnectedTip:  "Disconnected",
		enableVPN:        "Enable VPN",
		enableVPNTip:     "Enable the VPN in " + platform.DisplayName,
	},
	"ru": {
		initializing:     "Запуск...",
		statusTooltip:    "Текущий статус VPN",
		openTitle:        "Открыть «" + platform.DisplayName + "»",
		openTooltip:      "Показать окно «" + platform.DisplayName + "»",
		vpnTooltip:       "Быстрое управление VPN",
		gpuEnableTitle:   "Перезапустить с GPU-ускорением",
		gpuEnableTip:     "Снова рисовать окно «" + platform.DisplayName + "» на GPU",
		gpuDisableTitle:  "Чёрное окно? Перезапустить без GPU",
		gpuDisableTip:    "Рисовать окно «" + platform.DisplayName + "» программно",
		quitTitle:        "Выйти",
		quitTooltip:      "Закрыть «" + platform.DisplayName + "»",
		connecting:       "VPN: подключение...",
		connectingTip:    "Подключение",
		connectingAct:    "Подключение...",
		connectingActTip: "Подождите, пока установится соединение",
		disconnecting:    "VPN: отключение...",
		disconnectingTip: "Отключение",
		disconnectingAct: "Отключение...",
		disconnectingAT:  "Подождите, пока завершится отключение",
		connected:        "VPN: подключено",
		connectedTip:     "Подключено",
		noInternet:       "VPN: нет интернета",
		noInternetTip:    "Подключено, но нет интернета",
		disableVPN:       "Отключить VPN",
		disableVPNTip:    "Отключить VPN в «" + platform.DisplayName + "»",
		disconnected:     "VPN: отключено",
		disconnectedTip:  "Отключено",
		enableVPN:        "Включить VPN",
		enableVPNTip:     "Включить VPN в «" + platform.DisplayName + "»",
	},
}

func stringsFor(lang string) trayStrings {
	if s, ok := trayCatalog[lang]; ok {
		return s
	}
	return trayCatalog["en"]
}

func newManager(config Config) Manager {
	t := &beamTray{
		config:     config,
		lang:       "sr",
		lastStatus: types.StatusDisconnected,
	}
	startSystray(t)
	return t
}

func (t *beamTray) onReady() {
	if len(t.config.Icon) > 0 {
		systray.SetIcon(t.config.Icon)
	}

	t.mu.Lock()
	lang := t.lang
	status := t.lastStatus
	t.mu.Unlock()

	s := stringsFor(lang)
	systray.SetTooltip(trayLabel())

	systray.SetOnTapped(func() {
		go func() {
			defer platform.RecoverAndLog("tray-icon-tap")
			if t.config.OnShow != nil {
				t.config.OnShow()
			}
		}()
	})

	t.statusItem = systray.AddMenuItem(s.initializing, s.statusTooltip)
	t.statusItem.Disable()

	systray.AddSeparator()

	t.openItem = systray.AddMenuItem(s.openTitle, s.openTooltip)
	t.vpnItem = systray.AddMenuItem(s.enableVPN, s.vpnTooltip)

	systray.AddSeparator()

	if t.config.OnToggleGPU != nil {
		if t.config.GPUDisabled {
			t.gpuItem = systray.AddMenuItem(s.gpuEnableTitle, s.gpuEnableTip)
		} else {
			t.gpuItem = systray.AddMenuItem(s.gpuDisableTitle, s.gpuDisableTip)
		}
	}

	t.quitItem = systray.AddMenuItem(s.quitTitle, s.quitTooltip)

	t.mu.Lock()
	t.ready = true
	t.mu.Unlock()

	go func() {
		for range t.openItem.ClickedCh {
			func() {
				defer platform.RecoverAndLog("tray-open-click")
				if t.config.OnShow != nil {
					t.config.OnShow()
				}
			}()
		}
	}()

	go func() {
		for range t.vpnItem.ClickedCh {
			func() {
				defer platform.RecoverAndLog("tray-toggle-vpn-click")
				if t.config.OnToggleVPN != nil {
					t.config.OnToggleVPN()
				}
			}()
		}
	}()

	if t.gpuItem != nil {
		go func() {
			for range t.gpuItem.ClickedCh {
				func() {
					defer platform.RecoverAndLog("tray-toggle-gpu-click")
					t.config.OnToggleGPU()
				}()
			}
		}()
	}

	go func() {
		for range t.quitItem.ClickedCh {
			func() {
				defer platform.RecoverAndLog("tray-quit-click")
				if t.config.OnQuit != nil {
					t.config.OnQuit()
				}
			}()
		}
	}()

	t.Sync(status)
}

func (t *beamTray) onExit() {}

func (t *beamTray) Quit() {
	t.quitting.Store(true)
	systray.Quit()
}

func (t *beamTray) SetLanguage(lang string) {
	t.mu.Lock()
	defer t.mu.Unlock()

	if lang == "" {
		return
	}
	t.lang = lang
	if !t.ready {
		return
	}
	t.applyStaticLabelsLocked()
	t.syncLocked(t.lastStatus)
}

func (t *beamTray) applyStaticLabelsLocked() {
	s := stringsFor(t.lang)
	if t.openItem != nil {
		t.openItem.SetTitle(s.openTitle)
		t.openItem.SetTooltip(s.openTooltip)
	}
	if t.gpuItem != nil {
		if t.config.GPUDisabled {
			t.gpuItem.SetTitle(s.gpuEnableTitle)
			t.gpuItem.SetTooltip(s.gpuEnableTip)
		} else {
			t.gpuItem.SetTitle(s.gpuDisableTitle)
			t.gpuItem.SetTooltip(s.gpuDisableTip)
		}
	}
	if t.quitItem != nil {
		t.quitItem.SetTitle(s.quitTitle)
		t.quitItem.SetTooltip(s.quitTooltip)
	}
}

func (t *beamTray) Sync(status types.VPNStatus) {
	t.mu.Lock()
	defer t.mu.Unlock()

	t.lastStatus = status
	if !t.ready || t.statusItem == nil || t.vpnItem == nil {
		return
	}
	t.syncLocked(status)
}

func (t *beamTray) syncLocked(status types.VPNStatus) {
	statusLabel, tooltip, actionLabel, actionTooltip, busy, connected := describeStatus(t.lang, status)

	t.statusItem.SetTitle(statusLabel)
	t.statusItem.SetTooltip(tooltip)

	t.vpnItem.SetTitle(actionLabel)
	t.vpnItem.SetTooltip(actionTooltip)

	if busy {
		t.vpnItem.Disable()
	} else {
		t.vpnItem.Enable()
	}

	if connected {
		t.vpnItem.Check()
	} else {
		t.vpnItem.Uncheck()
	}

	systray.SetTooltip(fmt.Sprintf("%s: %s", trayLabel(), tooltip))
}

func trayLabel() string {
	if platform.IsDevBuild() {
		return platform.DisplayName + " (Dev)"
	}
	return platform.DisplayName
}

func describeStatus(lang string, status types.VPNStatus) (statusLabel, tooltip, actionLabel, actionTooltip string, busy, connected bool) {
	s := stringsFor(lang)
	switch status {
	case types.StatusConnecting:
		return s.connecting, s.connectingTip, s.connectingAct, s.connectingActTip, true, false
	case types.StatusDisconnecting:
		return s.disconnecting, s.disconnectingTip, s.disconnectingAct, s.disconnectingAT, true, true
	case types.StatusConnected:
		return s.connected, s.connectedTip, s.disableVPN, s.disableVPNTip, false, true
	case types.StatusConnectedNoInternet:
		return s.noInternet, s.noInternetTip, s.disableVPN, s.disableVPNTip, false, true
	default:
		return s.disconnected, s.disconnectedTip, s.enableVPN, s.enableVPNTip, false, false
	}
}
