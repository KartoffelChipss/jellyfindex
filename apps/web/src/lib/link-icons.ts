import { Book, Download, ExternalLink, Globe, Languages, PiggyBank } from 'lucide-react';
import type { LinkType } from '@jellyfindex/schema';
import GitHub from 'astro-simple-icons/icons/github';
import GitLab from 'astro-simple-icons/icons/gitlab';
import Bitbucket from 'astro-simple-icons/icons/bitbucket';
import Sourcehut from 'astro-simple-icons/icons/sourcehut';
import Codeberg from 'astro-simple-icons/icons/codeberg';
import AppStore from 'astro-simple-icons/icons/appstore';
import GooglePlay from 'astro-simple-icons/icons/googleplay';
import Fdroid from 'astro-simple-icons/icons/fdroid';
import Flathub from 'astro-simple-icons/icons/flathub';
import ArchLinux from 'astro-simple-icons/icons/archlinux';
import Obtainium from 'astro-simple-icons/icons/obtainium';
import Discord from 'astro-simple-icons/icons/discord';
import Matrix from 'astro-simple-icons/icons/matrix';
import Microsoft from '@/components/icons/Microsoft.astro';

/** Picks an icon for a client link, preferring a brand mark for known hosts/stores. */
export function iconForLink(type: LinkType, isInstall: boolean) {
    if (isInstall) return Download;
    switch (type) {
        case 'website':
            return Globe;
        case 'documentation':
            return Book;
        case 'donation':
            return PiggyBank;
        case 'translations':
            return Languages;
        case 'github':
            return GitHub;
        case 'gitlab':
            return GitLab;
        case 'bitbucket':
            return Bitbucket;
        case 'sourcehut':
            return Sourcehut;
        case 'codeberg':
            return Codeberg;
        case 'app-store':
            return AppStore;
        case 'google-play':
            return GooglePlay;
        case 'microsoft-store':
            return Microsoft;
        case 'f-droid':
            return Fdroid;
        case 'flathub':
            return Flathub;
        case 'aur':
            return ArchLinux;
        case 'obtainium':
            return Obtainium;
        case 'discord':
            return Discord;
        case 'matrix':
            return Matrix;
        default:
            return ExternalLink;
    }
}
