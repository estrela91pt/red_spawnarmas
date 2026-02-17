fx_version 'cerulean'
game 'gta5'

name 'red_spawnarmas'
author 'Goncalo'
description 'Menu Spawn Armas'
version '1.0.0'

ui_page 'html/index.html'

files {
    'html/index.html',
    'html/style.css',
    'html/script.js',
    'html/img/*.png'
}

client_script 'client.lua'
server_script 'server.lua'

lua54 'yes'
