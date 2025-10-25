<?php

spl_autoload_register('inglobal_autoloader');

function inglobal_autoloader($class) {
	load_by_segment('coingenios\travels', 'classes', $class);
	load_by_segment('coingenios\travels', 'views', $class);
	load_by_segment('coingenios\travels', 'template-parts', $class);
}

function load_by_segment($namespace, $into_path, $class)
{
    if (strpos($class, $namespace) !== 0) {
		return;
	}
	
    $class = str_replace($namespace, '', $class);

    $class = str_replace('\\', DIRECTORY_SEPARATOR, $class) . '.php';
	$directory = get_template_directory();
	$path = $directory . DIRECTORY_SEPARATOR . $into_path;

	if (file_exists($path . DIRECTORY_SEPARATOR . $class)) {
		require_once($path . DIRECTORY_SEPARATOR . $class);
	}
	else {

		$scan = scandir($path);

		foreach($scan as $folder) {
			if (is_dir($path . DIRECTORY_SEPARATOR. $folder)) {
				if (file_exists($path . DIRECTORY_SEPARATOR. $folder . DIRECTORY_SEPARATOR . $class)) {
					require_once($path . DIRECTORY_SEPARATOR. $folder . DIRECTORY_SEPARATOR . $class);
				}
			}			
		}
	}
}

?>