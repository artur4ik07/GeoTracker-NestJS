/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 40.0, "minX": 0.0, "maxY": 5375.0, "series": [{"data": [[0.0, 40.0], [0.1, 65.0], [0.2, 77.0], [0.3, 82.0], [0.4, 87.0], [0.5, 91.0], [0.6, 94.0], [0.7, 98.0], [0.8, 104.0], [0.9, 108.0], [1.0, 111.0], [1.1, 114.0], [1.2, 116.0], [1.3, 118.0], [1.4, 120.0], [1.5, 124.0], [1.6, 128.0], [1.7, 129.0], [1.8, 132.0], [1.9, 133.0], [2.0, 135.0], [2.1, 137.0], [2.2, 142.0], [2.3, 148.0], [2.4, 154.0], [2.5, 157.0], [2.6, 161.0], [2.7, 164.0], [2.8, 167.0], [2.9, 171.0], [3.0, 177.0], [3.1, 187.0], [3.2, 202.0], [3.3, 214.0], [3.4, 225.0], [3.5, 242.0], [3.6, 251.0], [3.7, 268.0], [3.8, 288.0], [3.9, 316.0], [4.0, 327.0], [4.1, 336.0], [4.2, 356.0], [4.3, 367.0], [4.4, 371.0], [4.5, 377.0], [4.6, 381.0], [4.7, 392.0], [4.8, 394.0], [4.9, 411.0], [5.0, 413.0], [5.1, 414.0], [5.2, 418.0], [5.3, 422.0], [5.4, 426.0], [5.5, 429.0], [5.6, 431.0], [5.7, 433.0], [5.8, 435.0], [5.9, 437.0], [6.0, 438.0], [6.1, 440.0], [6.2, 442.0], [6.3, 444.0], [6.4, 445.0], [6.5, 447.0], [6.6, 448.0], [6.7, 449.0], [6.8, 451.0], [6.9, 452.0], [7.0, 454.0], [7.1, 456.0], [7.2, 457.0], [7.3, 459.0], [7.4, 459.0], [7.5, 460.0], [7.6, 461.0], [7.7, 463.0], [7.8, 466.0], [7.9, 466.0], [8.0, 467.0], [8.1, 468.0], [8.2, 469.0], [8.3, 470.0], [8.4, 471.0], [8.5, 472.0], [8.6, 473.0], [8.7, 474.0], [8.8, 474.0], [8.9, 475.0], [9.0, 476.0], [9.1, 477.0], [9.2, 478.0], [9.3, 479.0], [9.4, 480.0], [9.5, 481.0], [9.6, 483.0], [9.7, 484.0], [9.8, 485.0], [9.9, 486.0], [10.0, 487.0], [10.1, 488.0], [10.2, 489.0], [10.3, 491.0], [10.4, 492.0], [10.5, 493.0], [10.6, 494.0], [10.7, 495.0], [10.8, 496.0], [10.9, 496.0], [11.0, 497.0], [11.1, 498.0], [11.2, 499.0], [11.3, 500.0], [11.4, 501.0], [11.5, 501.0], [11.6, 502.0], [11.7, 503.0], [11.8, 504.0], [11.9, 505.0], [12.0, 506.0], [12.1, 507.0], [12.2, 508.0], [12.3, 509.0], [12.4, 509.0], [12.5, 510.0], [12.6, 510.0], [12.7, 511.0], [12.8, 512.0], [12.9, 513.0], [13.0, 514.0], [13.1, 514.0], [13.2, 515.0], [13.3, 516.0], [13.4, 517.0], [13.5, 518.0], [13.6, 518.0], [13.7, 519.0], [13.8, 520.0], [13.9, 521.0], [14.0, 522.0], [14.1, 522.0], [14.2, 523.0], [14.3, 524.0], [14.4, 524.0], [14.5, 525.0], [14.6, 525.0], [14.7, 526.0], [14.8, 527.0], [14.9, 527.0], [15.0, 528.0], [15.1, 529.0], [15.2, 529.0], [15.3, 530.0], [15.4, 530.0], [15.5, 531.0], [15.6, 531.0], [15.7, 532.0], [15.8, 532.0], [15.9, 533.0], [16.0, 534.0], [16.1, 535.0], [16.2, 536.0], [16.3, 537.0], [16.4, 538.0], [16.5, 538.0], [16.6, 539.0], [16.7, 541.0], [16.8, 541.0], [16.9, 541.0], [17.0, 542.0], [17.1, 542.0], [17.2, 543.0], [17.3, 544.0], [17.4, 545.0], [17.5, 545.0], [17.6, 546.0], [17.7, 547.0], [17.8, 547.0], [17.9, 548.0], [18.0, 549.0], [18.1, 549.0], [18.2, 550.0], [18.3, 551.0], [18.4, 551.0], [18.5, 552.0], [18.6, 552.0], [18.7, 553.0], [18.8, 554.0], [18.9, 554.0], [19.0, 555.0], [19.1, 556.0], [19.2, 556.0], [19.3, 556.0], [19.4, 557.0], [19.5, 558.0], [19.6, 559.0], [19.7, 560.0], [19.8, 560.0], [19.9, 560.0], [20.0, 561.0], [20.1, 562.0], [20.2, 563.0], [20.3, 563.0], [20.4, 564.0], [20.5, 565.0], [20.6, 566.0], [20.7, 566.0], [20.8, 567.0], [20.9, 568.0], [21.0, 569.0], [21.1, 571.0], [21.2, 572.0], [21.3, 572.0], [21.4, 573.0], [21.5, 574.0], [21.6, 575.0], [21.7, 575.0], [21.8, 576.0], [21.9, 577.0], [22.0, 578.0], [22.1, 579.0], [22.2, 579.0], [22.3, 579.0], [22.4, 580.0], [22.5, 581.0], [22.6, 581.0], [22.7, 582.0], [22.8, 582.0], [22.9, 583.0], [23.0, 583.0], [23.1, 584.0], [23.2, 585.0], [23.3, 586.0], [23.4, 587.0], [23.5, 587.0], [23.6, 588.0], [23.7, 589.0], [23.8, 590.0], [23.9, 591.0], [24.0, 592.0], [24.1, 592.0], [24.2, 593.0], [24.3, 594.0], [24.4, 594.0], [24.5, 595.0], [24.6, 596.0], [24.7, 597.0], [24.8, 597.0], [24.9, 598.0], [25.0, 599.0], [25.1, 599.0], [25.2, 599.0], [25.3, 600.0], [25.4, 600.0], [25.5, 601.0], [25.6, 601.0], [25.7, 602.0], [25.8, 603.0], [25.9, 604.0], [26.0, 605.0], [26.1, 606.0], [26.2, 606.0], [26.3, 607.0], [26.4, 608.0], [26.5, 610.0], [26.6, 610.0], [26.7, 611.0], [26.8, 612.0], [26.9, 612.0], [27.0, 613.0], [27.1, 614.0], [27.2, 615.0], [27.3, 615.0], [27.4, 616.0], [27.5, 617.0], [27.6, 618.0], [27.7, 618.0], [27.8, 619.0], [27.9, 620.0], [28.0, 622.0], [28.1, 623.0], [28.2, 624.0], [28.3, 625.0], [28.4, 626.0], [28.5, 627.0], [28.6, 627.0], [28.7, 628.0], [28.8, 628.0], [28.9, 630.0], [29.0, 630.0], [29.1, 632.0], [29.2, 632.0], [29.3, 633.0], [29.4, 634.0], [29.5, 635.0], [29.6, 635.0], [29.7, 636.0], [29.8, 637.0], [29.9, 638.0], [30.0, 639.0], [30.1, 639.0], [30.2, 640.0], [30.3, 641.0], [30.4, 642.0], [30.5, 643.0], [30.6, 644.0], [30.7, 645.0], [30.8, 646.0], [30.9, 646.0], [31.0, 647.0], [31.1, 648.0], [31.2, 648.0], [31.3, 648.0], [31.4, 649.0], [31.5, 650.0], [31.6, 650.0], [31.7, 651.0], [31.8, 652.0], [31.9, 652.0], [32.0, 652.0], [32.1, 653.0], [32.2, 653.0], [32.3, 654.0], [32.4, 654.0], [32.5, 655.0], [32.6, 656.0], [32.7, 656.0], [32.8, 657.0], [32.9, 657.0], [33.0, 658.0], [33.1, 659.0], [33.2, 659.0], [33.3, 660.0], [33.4, 661.0], [33.5, 662.0], [33.6, 662.0], [33.7, 663.0], [33.8, 664.0], [33.9, 665.0], [34.0, 666.0], [34.1, 666.0], [34.2, 667.0], [34.3, 668.0], [34.4, 668.0], [34.5, 669.0], [34.6, 670.0], [34.7, 670.0], [34.8, 671.0], [34.9, 671.0], [35.0, 672.0], [35.1, 672.0], [35.2, 673.0], [35.3, 674.0], [35.4, 674.0], [35.5, 675.0], [35.6, 677.0], [35.7, 677.0], [35.8, 678.0], [35.9, 679.0], [36.0, 679.0], [36.1, 680.0], [36.2, 680.0], [36.3, 681.0], [36.4, 681.0], [36.5, 682.0], [36.6, 683.0], [36.7, 683.0], [36.8, 684.0], [36.9, 685.0], [37.0, 685.0], [37.1, 686.0], [37.2, 686.0], [37.3, 687.0], [37.4, 688.0], [37.5, 688.0], [37.6, 689.0], [37.7, 689.0], [37.8, 690.0], [37.9, 690.0], [38.0, 691.0], [38.1, 692.0], [38.2, 692.0], [38.3, 693.0], [38.4, 693.0], [38.5, 693.0], [38.6, 694.0], [38.7, 694.0], [38.8, 695.0], [38.9, 695.0], [39.0, 696.0], [39.1, 696.0], [39.2, 696.0], [39.3, 697.0], [39.4, 697.0], [39.5, 698.0], [39.6, 698.0], [39.7, 699.0], [39.8, 699.0], [39.9, 699.0], [40.0, 700.0], [40.1, 700.0], [40.2, 700.0], [40.3, 701.0], [40.4, 701.0], [40.5, 702.0], [40.6, 702.0], [40.7, 703.0], [40.8, 703.0], [40.9, 704.0], [41.0, 704.0], [41.1, 705.0], [41.2, 706.0], [41.3, 706.0], [41.4, 706.0], [41.5, 707.0], [41.6, 707.0], [41.7, 708.0], [41.8, 709.0], [41.9, 709.0], [42.0, 710.0], [42.1, 711.0], [42.2, 711.0], [42.3, 712.0], [42.4, 712.0], [42.5, 713.0], [42.6, 713.0], [42.7, 714.0], [42.8, 715.0], [42.9, 715.0], [43.0, 716.0], [43.1, 716.0], [43.2, 717.0], [43.3, 717.0], [43.4, 718.0], [43.5, 719.0], [43.6, 719.0], [43.7, 719.0], [43.8, 720.0], [43.9, 720.0], [44.0, 721.0], [44.1, 721.0], [44.2, 722.0], [44.3, 722.0], [44.4, 722.0], [44.5, 723.0], [44.6, 723.0], [44.7, 724.0], [44.8, 724.0], [44.9, 724.0], [45.0, 725.0], [45.1, 725.0], [45.2, 726.0], [45.3, 726.0], [45.4, 727.0], [45.5, 727.0], [45.6, 728.0], [45.7, 728.0], [45.8, 729.0], [45.9, 730.0], [46.0, 730.0], [46.1, 731.0], [46.2, 731.0], [46.3, 731.0], [46.4, 732.0], [46.5, 732.0], [46.6, 733.0], [46.7, 733.0], [46.8, 734.0], [46.9, 734.0], [47.0, 735.0], [47.1, 736.0], [47.2, 736.0], [47.3, 736.0], [47.4, 737.0], [47.5, 738.0], [47.6, 738.0], [47.7, 739.0], [47.8, 740.0], [47.9, 740.0], [48.0, 741.0], [48.1, 741.0], [48.2, 742.0], [48.3, 743.0], [48.4, 743.0], [48.5, 744.0], [48.6, 744.0], [48.7, 744.0], [48.8, 745.0], [48.9, 745.0], [49.0, 746.0], [49.1, 747.0], [49.2, 747.0], [49.3, 748.0], [49.4, 748.0], [49.5, 749.0], [49.6, 749.0], [49.7, 750.0], [49.8, 750.0], [49.9, 750.0], [50.0, 751.0], [50.1, 751.0], [50.2, 752.0], [50.3, 752.0], [50.4, 752.0], [50.5, 753.0], [50.6, 754.0], [50.7, 754.0], [50.8, 755.0], [50.9, 755.0], [51.0, 756.0], [51.1, 756.0], [51.2, 757.0], [51.3, 757.0], [51.4, 758.0], [51.5, 758.0], [51.6, 758.0], [51.7, 759.0], [51.8, 760.0], [51.9, 760.0], [52.0, 760.0], [52.1, 761.0], [52.2, 761.0], [52.3, 762.0], [52.4, 762.0], [52.5, 762.0], [52.6, 763.0], [52.7, 764.0], [52.8, 764.0], [52.9, 764.0], [53.0, 765.0], [53.1, 766.0], [53.2, 766.0], [53.3, 767.0], [53.4, 767.0], [53.5, 767.0], [53.6, 768.0], [53.7, 769.0], [53.8, 769.0], [53.9, 769.0], [54.0, 770.0], [54.1, 770.0], [54.2, 771.0], [54.3, 772.0], [54.4, 772.0], [54.5, 772.0], [54.6, 773.0], [54.7, 773.0], [54.8, 774.0], [54.9, 774.0], [55.0, 775.0], [55.1, 775.0], [55.2, 776.0], [55.3, 776.0], [55.4, 777.0], [55.5, 777.0], [55.6, 778.0], [55.7, 778.0], [55.8, 779.0], [55.9, 780.0], [56.0, 780.0], [56.1, 781.0], [56.2, 781.0], [56.3, 781.0], [56.4, 782.0], [56.5, 782.0], [56.6, 783.0], [56.7, 783.0], [56.8, 784.0], [56.9, 785.0], [57.0, 786.0], [57.1, 786.0], [57.2, 787.0], [57.3, 787.0], [57.4, 788.0], [57.5, 788.0], [57.6, 789.0], [57.7, 789.0], [57.8, 790.0], [57.9, 791.0], [58.0, 791.0], [58.1, 791.0], [58.2, 791.0], [58.3, 792.0], [58.4, 792.0], [58.5, 792.0], [58.6, 793.0], [58.7, 793.0], [58.8, 794.0], [58.9, 794.0], [59.0, 794.0], [59.1, 795.0], [59.2, 795.0], [59.3, 796.0], [59.4, 796.0], [59.5, 796.0], [59.6, 797.0], [59.7, 797.0], [59.8, 797.0], [59.9, 797.0], [60.0, 798.0], [60.1, 798.0], [60.2, 799.0], [60.3, 799.0], [60.4, 799.0], [60.5, 800.0], [60.6, 800.0], [60.7, 801.0], [60.8, 801.0], [60.9, 802.0], [61.0, 802.0], [61.1, 803.0], [61.2, 803.0], [61.3, 804.0], [61.4, 804.0], [61.5, 804.0], [61.6, 805.0], [61.7, 806.0], [61.8, 806.0], [61.9, 807.0], [62.0, 808.0], [62.1, 808.0], [62.2, 809.0], [62.3, 809.0], [62.4, 810.0], [62.5, 810.0], [62.6, 811.0], [62.7, 811.0], [62.8, 812.0], [62.9, 813.0], [63.0, 813.0], [63.1, 814.0], [63.2, 815.0], [63.3, 815.0], [63.4, 815.0], [63.5, 816.0], [63.6, 816.0], [63.7, 816.0], [63.8, 817.0], [63.9, 817.0], [64.0, 818.0], [64.1, 818.0], [64.2, 818.0], [64.3, 819.0], [64.4, 819.0], [64.5, 819.0], [64.6, 819.0], [64.7, 820.0], [64.8, 820.0], [64.9, 820.0], [65.0, 821.0], [65.1, 822.0], [65.2, 822.0], [65.3, 822.0], [65.4, 823.0], [65.5, 823.0], [65.6, 824.0], [65.7, 824.0], [65.8, 824.0], [65.9, 825.0], [66.0, 825.0], [66.1, 826.0], [66.2, 826.0], [66.3, 826.0], [66.4, 827.0], [66.5, 827.0], [66.6, 828.0], [66.7, 828.0], [66.8, 829.0], [66.9, 830.0], [67.0, 831.0], [67.1, 831.0], [67.2, 832.0], [67.3, 833.0], [67.4, 833.0], [67.5, 834.0], [67.6, 834.0], [67.7, 835.0], [67.8, 835.0], [67.9, 836.0], [68.0, 836.0], [68.1, 837.0], [68.2, 837.0], [68.3, 838.0], [68.4, 838.0], [68.5, 839.0], [68.6, 840.0], [68.7, 840.0], [68.8, 841.0], [68.9, 841.0], [69.0, 841.0], [69.1, 842.0], [69.2, 843.0], [69.3, 843.0], [69.4, 844.0], [69.5, 844.0], [69.6, 845.0], [69.7, 845.0], [69.8, 846.0], [69.9, 846.0], [70.0, 847.0], [70.1, 847.0], [70.2, 848.0], [70.3, 849.0], [70.4, 849.0], [70.5, 850.0], [70.6, 850.0], [70.7, 851.0], [70.8, 851.0], [70.9, 852.0], [71.0, 852.0], [71.1, 853.0], [71.2, 853.0], [71.3, 854.0], [71.4, 854.0], [71.5, 855.0], [71.6, 855.0], [71.7, 856.0], [71.8, 857.0], [71.9, 857.0], [72.0, 858.0], [72.1, 858.0], [72.2, 859.0], [72.3, 859.0], [72.4, 859.0], [72.5, 860.0], [72.6, 861.0], [72.7, 861.0], [72.8, 862.0], [72.9, 862.0], [73.0, 863.0], [73.1, 864.0], [73.2, 864.0], [73.3, 865.0], [73.4, 865.0], [73.5, 866.0], [73.6, 867.0], [73.7, 867.0], [73.8, 868.0], [73.9, 869.0], [74.0, 870.0], [74.1, 870.0], [74.2, 871.0], [74.3, 871.0], [74.4, 872.0], [74.5, 872.0], [74.6, 873.0], [74.7, 874.0], [74.8, 874.0], [74.9, 875.0], [75.0, 875.0], [75.1, 876.0], [75.2, 876.0], [75.3, 877.0], [75.4, 878.0], [75.5, 878.0], [75.6, 878.0], [75.7, 879.0], [75.8, 879.0], [75.9, 880.0], [76.0, 880.0], [76.1, 881.0], [76.2, 881.0], [76.3, 882.0], [76.4, 883.0], [76.5, 883.0], [76.6, 884.0], [76.7, 884.0], [76.8, 885.0], [76.9, 886.0], [77.0, 886.0], [77.1, 887.0], [77.2, 887.0], [77.3, 888.0], [77.4, 889.0], [77.5, 889.0], [77.6, 890.0], [77.7, 890.0], [77.8, 891.0], [77.9, 891.0], [78.0, 892.0], [78.1, 892.0], [78.2, 893.0], [78.3, 893.0], [78.4, 893.0], [78.5, 894.0], [78.6, 895.0], [78.7, 895.0], [78.8, 896.0], [78.9, 896.0], [79.0, 897.0], [79.1, 897.0], [79.2, 898.0], [79.3, 898.0], [79.4, 899.0], [79.5, 900.0], [79.6, 901.0], [79.7, 902.0], [79.8, 903.0], [79.9, 904.0], [80.0, 904.0], [80.1, 905.0], [80.2, 906.0], [80.3, 907.0], [80.4, 908.0], [80.5, 909.0], [80.6, 910.0], [80.7, 911.0], [80.8, 911.0], [80.9, 912.0], [81.0, 913.0], [81.1, 913.0], [81.2, 913.0], [81.3, 914.0], [81.4, 915.0], [81.5, 916.0], [81.6, 917.0], [81.7, 918.0], [81.8, 918.0], [81.9, 919.0], [82.0, 920.0], [82.1, 920.0], [82.2, 921.0], [82.3, 922.0], [82.4, 923.0], [82.5, 923.0], [82.6, 924.0], [82.7, 926.0], [82.8, 926.0], [82.9, 927.0], [83.0, 928.0], [83.1, 929.0], [83.2, 930.0], [83.3, 931.0], [83.4, 933.0], [83.5, 933.0], [83.6, 934.0], [83.7, 934.0], [83.8, 935.0], [83.9, 936.0], [84.0, 937.0], [84.1, 937.0], [84.2, 938.0], [84.3, 939.0], [84.4, 940.0], [84.5, 941.0], [84.6, 941.0], [84.7, 942.0], [84.8, 943.0], [84.9, 945.0], [85.0, 946.0], [85.1, 947.0], [85.2, 948.0], [85.3, 948.0], [85.4, 950.0], [85.5, 951.0], [85.6, 952.0], [85.7, 953.0], [85.8, 955.0], [85.9, 955.0], [86.0, 956.0], [86.1, 957.0], [86.2, 958.0], [86.3, 959.0], [86.4, 960.0], [86.5, 961.0], [86.6, 962.0], [86.7, 962.0], [86.8, 964.0], [86.9, 965.0], [87.0, 966.0], [87.1, 967.0], [87.2, 967.0], [87.3, 968.0], [87.4, 969.0], [87.5, 970.0], [87.6, 970.0], [87.7, 972.0], [87.8, 972.0], [87.9, 973.0], [88.0, 975.0], [88.1, 976.0], [88.2, 977.0], [88.3, 978.0], [88.4, 979.0], [88.5, 980.0], [88.6, 981.0], [88.7, 982.0], [88.8, 983.0], [88.9, 983.0], [89.0, 984.0], [89.1, 985.0], [89.2, 986.0], [89.3, 987.0], [89.4, 988.0], [89.5, 988.0], [89.6, 989.0], [89.7, 989.0], [89.8, 991.0], [89.9, 991.0], [90.0, 992.0], [90.1, 993.0], [90.2, 994.0], [90.3, 995.0], [90.4, 995.0], [90.5, 996.0], [90.6, 997.0], [90.7, 998.0], [90.8, 998.0], [90.9, 1000.0], [91.0, 1000.0], [91.1, 1001.0], [91.2, 1002.0], [91.3, 1003.0], [91.4, 1004.0], [91.5, 1005.0], [91.6, 1006.0], [91.7, 1006.0], [91.8, 1007.0], [91.9, 1008.0], [92.0, 1009.0], [92.1, 1011.0], [92.2, 1011.0], [92.3, 1012.0], [92.4, 1013.0], [92.5, 1014.0], [92.6, 1014.0], [92.7, 1015.0], [92.8, 1016.0], [92.9, 1017.0], [93.0, 1019.0], [93.1, 1020.0], [93.2, 1021.0], [93.3, 1022.0], [93.4, 1023.0], [93.5, 1024.0], [93.6, 1025.0], [93.7, 1027.0], [93.8, 1029.0], [93.9, 1031.0], [94.0, 1032.0], [94.1, 1033.0], [94.2, 1035.0], [94.3, 1037.0], [94.4, 1038.0], [94.5, 1039.0], [94.6, 1041.0], [94.7, 1042.0], [94.8, 1043.0], [94.9, 1045.0], [95.0, 1048.0], [95.1, 1050.0], [95.2, 1051.0], [95.3, 1054.0], [95.4, 1057.0], [95.5, 1059.0], [95.6, 1061.0], [95.7, 1062.0], [95.8, 1064.0], [95.9, 1066.0], [96.0, 1067.0], [96.1, 1068.0], [96.2, 1072.0], [96.3, 1075.0], [96.4, 1077.0], [96.5, 1078.0], [96.6, 1082.0], [96.7, 1085.0], [96.8, 1090.0], [96.9, 1091.0], [97.0, 1093.0], [97.1, 1098.0], [97.2, 1100.0], [97.3, 1107.0], [97.4, 1112.0], [97.5, 1120.0], [97.6, 1124.0], [97.7, 1133.0], [97.8, 1147.0], [97.9, 1156.0], [98.0, 1163.0], [98.1, 1178.0], [98.2, 1193.0], [98.3, 1222.0], [98.4, 1257.0], [98.5, 1339.0], [98.6, 1455.0], [98.7, 1544.0], [98.8, 1635.0], [98.9, 1845.0], [99.0, 1973.0], [99.1, 2380.0], [99.2, 2729.0], [99.3, 3088.0], [99.4, 3292.0], [99.5, 3614.0], [99.6, 3932.0], [99.7, 4304.0], [99.8, 4473.0], [99.9, 4800.0], [100.0, 5375.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1549.0, "series": [{"data": [[0.0, 54.0], [600.0, 1115.0], [700.0, 1549.0], [800.0, 1437.0], [900.0, 866.0], [1000.0, 473.0], [1100.0, 81.0], [1200.0, 19.0], [1300.0, 8.0], [1400.0, 4.0], [1500.0, 10.0], [1600.0, 7.0], [1700.0, 2.0], [1800.0, 3.0], [1900.0, 8.0], [2000.0, 1.0], [2200.0, 3.0], [2300.0, 2.0], [2400.0, 3.0], [2500.0, 1.0], [2600.0, 3.0], [2700.0, 1.0], [2800.0, 2.0], [2900.0, 3.0], [3000.0, 4.0], [3100.0, 2.0], [3200.0, 4.0], [3300.0, 3.0], [3400.0, 2.0], [3500.0, 2.0], [3600.0, 2.0], [3700.0, 2.0], [3800.0, 3.0], [3900.0, 2.0], [4000.0, 1.0], [4100.0, 1.0], [4300.0, 3.0], [4200.0, 4.0], [4400.0, 5.0], [4500.0, 5.0], [4600.0, 1.0], [4700.0, 1.0], [4800.0, 1.0], [5000.0, 1.0], [5100.0, 3.0], [5200.0, 1.0], [5300.0, 2.0], [100.0, 188.0], [200.0, 50.0], [300.0, 74.0], [400.0, 486.0], [500.0, 1057.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 5300.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 103.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6602.0, "series": [{"data": [[0.0, 860.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6602.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 103.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 38.36007827788653, "minX": 1.79683662E12, "maxY": 50.0, "series": [{"data": [[1.79683668E12, 50.0], [1.79683662E12, 38.36007827788653], [1.79683674E12, 49.575242718446624]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683674E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 141.09375, "minX": 1.0, "maxY": 1202.7272727272727, "series": [{"data": [[2.0, 763.0], [3.0, 776.0], [4.0, 754.0], [5.0, 750.0], [6.0, 755.0], [7.0, 777.0], [8.0, 788.0], [9.0, 798.0], [10.0, 839.0], [11.0, 586.5], [12.0, 581.0], [13.0, 548.0], [14.0, 1202.7272727272727], [15.0, 170.14285714285714], [16.0, 213.5263157894737], [17.0, 143.6], [18.0, 153.07407407407408], [19.0, 186.0], [20.0, 161.5263157894737], [21.0, 141.09375], [22.0, 193.2173913043478], [23.0, 270.0526315789474], [24.0, 200.39285714285717], [25.0, 157.547619047619], [26.0, 219.07142857142856], [27.0, 346.47368421052624], [28.0, 372.5714285714286], [29.0, 450.625], [30.0, 565.3], [31.0, 693.8333333333333], [32.0, 569.4705882352941], [33.0, 450.9230769230769], [34.0, 497.0], [35.0, 663.7499999999999], [36.0, 794.0], [37.0, 789.3333333333334], [38.0, 801.5], [39.0, 722.7368421052631], [40.0, 566.5], [41.0, 673.5454545454546], [42.0, 707.8181818181818], [43.0, 789.875], [44.0, 805.5294117647059], [45.0, 724.2], [46.0, 691.4], [47.0, 787.3636363636363], [48.0, 836.1111111111111], [49.0, 1005.6666666666666], [50.0, 789.7441560304043], [1.0, 713.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.26556510244558, 760.92081956378]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2980.8333333333335, "minX": 1.79683662E12, "maxY": 499367.1, "series": [{"data": [[1.79683668E12, 499367.1], [1.79683662E12, 139477.61666666667], [1.79683674E12, 393599.11666666664]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683668E12, 10672.083333333334], [1.79683662E12, 2980.8333333333335], [1.79683674E12, 8411.666666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683674E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 548.1663405088061, "minX": 1.79683662E12, "maxY": 818.2208253621206, "series": [{"data": [[1.79683668E12, 818.2208253621206], [1.79683662E12, 548.1663405088061], [1.79683674E12, 763.6165048543711]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683674E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 548.0998043052833, "minX": 1.79683662E12, "maxY": 818.1893960098372, "series": [{"data": [[1.79683668E12, 818.1893960098372], [1.79683662E12, 548.0998043052833], [1.79683674E12, 763.5991678224702]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683674E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79683662E12, "maxY": 20.483365949119353, "series": [{"data": [[1.79683668E12, 6.763050013664937], [1.79683662E12, 20.483365949119353], [1.79683674E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683674E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 40.0, "minX": 1.79683662E12, "maxY": 5375.0, "series": [{"data": [[1.79683668E12, 5375.0], [1.79683662E12, 1660.0], [1.79683674E12, 1157.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683668E12, 1000.0], [1.79683662E12, 967.4000000000001], [1.79683674E12, 997.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683668E12, 3668.6000000000095], [1.79683662E12, 1273.77], [1.79683674E12, 1100.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683668E12, 1091.0], [1.79683662E12, 998.8499999999999], [1.79683674E12, 1039.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683668E12, 429.0], [1.79683662E12, 40.0], [1.79683674E12, 366.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683668E12, 763.0], [1.79683662E12, 592.5], [1.79683674E12, 775.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683674E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 133.0, "minX": 4.0, "maxY": 4752.5, "series": [{"data": [[4.0, 758.5], [5.0, 346.0], [6.0, 1538.0], [8.0, 3851.5], [10.0, 4752.5], [11.0, 1961.0], [12.0, 2937.0], [36.0, 3913.5], [45.0, 968.0], [44.0, 879.5], [47.0, 1017.0], [46.0, 1007.5], [49.0, 971.0], [50.0, 960.0], [51.0, 790.5], [53.0, 847.0], [52.0, 1056.5], [54.0, 881.0], [55.0, 674.0], [56.0, 877.0], [57.0, 856.0], [58.0, 906.5], [60.0, 733.5], [61.0, 770.0], [62.0, 862.5], [63.0, 902.0], [67.0, 751.0], [66.0, 631.0], [65.0, 775.0], [64.0, 662.5], [69.0, 819.0], [71.0, 693.5], [70.0, 721.0], [68.0, 670.5], [72.0, 815.0], [74.0, 775.5], [73.0, 698.0], [75.0, 732.0], [78.0, 650.0], [77.0, 698.0], [83.0, 662.0], [81.0, 686.0], [82.0, 714.0], [84.0, 470.5], [86.0, 636.5], [87.0, 557.5], [85.0, 637.0], [88.0, 611.5], [90.0, 716.5], [92.0, 587.5], [112.0, 163.0], [131.0, 133.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 131.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 133.0, "minX": 4.0, "maxY": 4752.0, "series": [{"data": [[4.0, 758.5], [5.0, 346.0], [6.0, 1538.0], [8.0, 3851.5], [10.0, 4752.0], [11.0, 1961.0], [12.0, 2937.0], [36.0, 3913.5], [45.0, 968.0], [44.0, 879.5], [47.0, 1017.0], [46.0, 1007.5], [49.0, 971.0], [50.0, 960.0], [51.0, 790.5], [53.0, 847.0], [52.0, 1056.5], [54.0, 881.0], [55.0, 674.0], [56.0, 877.0], [57.0, 856.0], [58.0, 906.5], [60.0, 733.5], [61.0, 769.5], [62.0, 862.5], [63.0, 902.0], [67.0, 751.0], [66.0, 631.0], [65.0, 775.0], [64.0, 662.5], [69.0, 819.0], [71.0, 693.5], [70.0, 721.0], [68.0, 670.5], [72.0, 815.0], [74.0, 775.5], [73.0, 698.0], [75.0, 732.0], [78.0, 650.0], [77.0, 698.0], [83.0, 662.0], [81.0, 686.0], [82.0, 714.0], [84.0, 470.5], [86.0, 636.5], [87.0, 557.5], [85.0, 637.0], [88.0, 611.5], [90.0, 716.5], [92.0, 587.5], [112.0, 163.0], [131.0, 133.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 131.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 17.85, "minX": 1.79683662E12, "maxY": 61.0, "series": [{"data": [[1.79683668E12, 61.0], [1.79683662E12, 17.85], [1.79683674E12, 47.233333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683674E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 17.033333333333335, "minX": 1.79683662E12, "maxY": 60.983333333333334, "series": [{"data": [[1.79683668E12, 60.983333333333334], [1.79683662E12, 17.033333333333335], [1.79683674E12, 48.06666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683674E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 17.033333333333335, "minX": 1.79683662E12, "maxY": 60.983333333333334, "series": [{"data": [[1.79683668E12, 60.983333333333334], [1.79683662E12, 17.033333333333335], [1.79683674E12, 48.06666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683674E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 17.033333333333335, "minX": 1.79683662E12, "maxY": 60.983333333333334, "series": [{"data": [[1.79683668E12, 60.983333333333334], [1.79683662E12, 17.033333333333335], [1.79683674E12, 48.06666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683674E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

