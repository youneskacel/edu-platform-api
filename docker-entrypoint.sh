#/bin/bash

if [[ "$ENV" ]]; then
    case "$ENV" in
        stage)
            cat .env-stage > .env
            echo "stage env is defined"
            ;;
        production)
            cat .env-prod > .env
            echo "prod env is defined"
            ;;
    esac
else
    echo "ENV var is not definded, running dev"
fi

exec $@