#!/usr/bin/env python3
"""Test E2E con Selenium - verifica todas las pantallas y CPU mode"""
import time, traceback
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

opts = Options()
opts.add_argument('--headless=new')
opts.add_argument('--no-sandbox')
opts.add_argument('--disable-dev-shm-usage')
opts.add_argument('--window-size=1280,720')
opts.add_argument('--disable-gpu')

URL = 'http://localhost:60868/index.html'
SCREENS_DIR = r'C:\Users\aa89943\.gemini\antigravity\scratch\Master-Chill'

driver = webdriver.Chrome(options=opts)
errors = []

try:
    print('Cargando juego...')
    driver.get(URL)
    time.sleep(5)

    # Capturar pantalla inicial
    driver.save_screenshot(SCREENS_DIR + '\\test_title.png')
    print('Screenshot: test_title.png')

    # Verificar que no hay errores JS
    logs = driver.get_log('browser')
    js_errors = [l for l in logs if l['level'] == 'SEVERE']
    if js_errors:
        for e in js_errors:
            print('ERROR JS:', e['message'])
            errors.append(e['message'])
    else:
        print('OK: 0 errores JS en boot')

    # Verificar estado del juego
    state = driver.execute_script("""
        try {
            var g = window.masterChillGame;
            if (!g) return 'NO_GAME';
            var scenes = g.scene.scenes;
            var active = scenes.filter(s => s.sys.settings.active).map(s => s.sys.settings.key);
            return active.join(',') || 'NO_ACTIVE';
        } catch(e) { return 'ERR:' + e.message; }
    """)
    print('Estado escenas activas:', state)

    # Navegar al menú: ENTER desde Title
    body = driver.find_element(By.TAG_NAME, 'body')
    body.send_keys(Keys.RETURN)
    time.sleep(1.5)
    driver.save_screenshot(SCREENS_DIR + '\\test_menu.png')

    state2 = driver.execute_script("""
        try {
            var g = window.masterChillGame;
            var scenes = g.scene.scenes;
            var active = scenes.filter(s => s.sys.settings.active).map(s => s.sys.settings.key);
            return active.join(',');
        } catch(e) { return 'ERR:' + e.message; }
    """)
    print('Después de ENTER desde title:', state2)

    # ENTER para ir a CharSelect
    body.send_keys(Keys.RETURN)
    time.sleep(1.5)
    driver.save_screenshot(SCREENS_DIR + '\\test_charselect.png')
    state3 = driver.execute_script("""
        var g = window.masterChillGame;
        var scenes = g.scene.scenes;
        return scenes.filter(s => s.sys.settings.active).map(s => s.sys.settings.key).join(',');
    """)
    print('Después del 2do ENTER (CharSelect?):', state3)

    # ENTER para ir a StageSelect
    body.send_keys(Keys.RETURN)
    time.sleep(1.5)
    driver.save_screenshot(SCREENS_DIR + '\\test_stage.png')
    state4 = driver.execute_script("""
        var g = window.masterChillGame;
        return g.scene.scenes.filter(s => s.sys.settings.active).map(s => s.sys.settings.key).join(',');
    """)
    print('StageSelect?:', state4)

    # ENTER para iniciar la pelea
    body.send_keys(Keys.RETURN)
    time.sleep(2.5)
    driver.save_screenshot(SCREENS_DIR + '\\test_fight.png')
    state5 = driver.execute_script("""
        var g = window.masterChillGame;
        return g.scene.scenes.filter(s => s.sys.settings.active).map(s => s.sys.settings.key).join(',');
    """)
    print('Fight?:', state5)

    # Comprobar que hay luchadores con vida
    fighter_info = driver.execute_script("""
        try {
            var g = window.masterChillGame;
            var fight = g.scene.getScene('Fight');
            if (!fight || !fight.fighter1) return 'NO_FIGHT';
            return 'P1:' + fight.fighter1.health + ' P2:' + fight.fighter2.health +
                   ' cpuMode:' + fight.cpuMode;
        } catch(e) { return 'ERR:' + e.message; }
    """)
    print('Luchadores:', fighter_info)

    # Simular ataques P1
    for _ in range(6):
        body.send_keys('f')
        time.sleep(0.18)
    for _ in range(4):
        body.send_keys('g')
        time.sleep(0.2)
    body.send_keys('r')  # especial
    time.sleep(0.4)

    driver.save_screenshot(SCREENS_DIR + '\\test_fight_combat.png')

    fighter_after = driver.execute_script("""
        try {
            var g = window.masterChillGame;
            var fight = g.scene.getScene('Fight');
            if (!fight || !fight.fighter1) return 'NO_FIGHT';
            return 'P1:' + fight.fighter1.health + ' P2:' + fight.fighter2.health +
                   ' P1combo:' + fight.fighter1.comboCount;
        } catch(e) { return 'ERR:' + e.message; }
    """)
    print('Después de ataques:', fighter_after)

    # Verificar errores JS después del combate
    logs2 = driver.get_log('browser')
    js_errors2 = [l for l in logs2 if l['level'] == 'SEVERE']
    if js_errors2:
        for e in js_errors2:
            print('ERROR JS post-combate:', e['message'])
            errors.append(e['message'])
    else:
        print('OK: 0 errores JS post-combate')

    print('\n=== RESUMEN ===')
    if errors:
        print(f'ERRORES ENCONTRADOS ({len(errors)}):')
        for e in errors: print(' -', e)
    else:
        print('TODAS LAS PRUEBAS PASARON')

except Exception as ex:
    print('EXCEPCIÓN:', traceback.format_exc())
finally:
    driver.quit()
    print('Driver cerrado.')
