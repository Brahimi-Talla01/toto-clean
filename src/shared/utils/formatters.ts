// Formate une date en string lisible
export function formatDate(date: Date): string {
      const options: Intl.DateTimeFormatOptions = {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
      };

      return new Intl.DateTimeFormat('en-US', options).format(date);
}

//Formater une date relative 
export function formatRelativeDate(date: Date): string {
      const now = new Date();

      const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

      if (diffInSeconds < 60) {
            return 'Just now';
      }

      const diffInMinutes = Math.floor(diffInSeconds / 60);
      if (diffInMinutes < 60) {
            return `${diffInMinutes} minute${diffInMinutes > 1 ? 's': ''} ago`;
      }

      const diffInHours = Math.floor(diffInMinutes / 60);
      if (diffInHours < 24) {
            return `${diffInHours} hour${diffInHours > 1 ? 's': ''} ago`;
      }

      const diffInDays = Math.floor(diffInMinutes / 24);
      if (diffInDays < 30) {
            return `${diffInDays} day${diffInDays > 1 ? 's': ''} ago`;
      }

      return formatDate(date);
}

//Tronquer un texte à une longueur donnée
export function truncateText(text: string, maxLength: number): string {
      if (text.length <= maxLength) {
            return text;
      }

      return `${text.substring(0, maxLength)}...`;
      
}