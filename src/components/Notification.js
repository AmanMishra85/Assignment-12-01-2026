import * as Notifications from 'expo-notifications';

export const sendNotification = (title, body, navigate = false) => {
    Notifications.scheduleNotificationAsync({
        content: {
            title: title,
            body: body,
            data: navigate ? { goToVideo: true } : {},
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        },
    });
};

export const scheduleNotification = (title, body, time = 1, navigate = false) => {
    Notifications.scheduleNotificationAsync({
        content: {
            title: title,
            body: body,
            data: navigate ? { goToVideo: true } : {},
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: time,
        },
    });
};

